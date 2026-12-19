import { isNode } from "../content/universe";

type Env = { DB?: D1Database; FEEDBACK_REVIEW_KEY?: string };
type Payload = Record<string, unknown>;
class Invalid extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message);
  }
}

function json(data: unknown, status = 200, cookie?: string) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
      ...(cookie ? { "Set-Cookie": cookie } : {}),
    },
  });
}

async function readBody(request: Request): Promise<Payload> {
  if (request.headers.get("origin") !== new URL(request.url).origin) throw new Invalid("Origin mismatch.", 403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json")
    throw new Invalid("JSON required.", 415);
  const reader = request.body?.getReader();
  if (!reader) throw new Invalid("Missing submission.");
  const bytes = new Uint8Array(2048);
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (size + value.length > bytes.length) {
      await reader.cancel();
      throw new Invalid("Submission too long.", 413);
    }
    bytes.set(value, size);
    size += value.length;
  }
  try {
    const data = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, size)));
    if (data && typeof data === "object" && !Array.isArray(data)) return data;
  } catch {
    /* Return the same message for any malformed body. */
  }
  throw new Invalid("Invalid submission.");
}

function only(input: Payload, ...keys: string[]) {
  if (Object.keys(input).some((k) => k !== "action" && !keys.includes(k))) throw new Invalid("Unexpected field.");
}
function id(value: unknown) {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 1)
    throw new Invalid("Unknown comment.");
  return value;
}
function clean(value: unknown, max: number) {
  if (
    typeof value !== "string" ||
    value.length > max ||
    /[\p{Cc}\u202a-\u202e\u2066-\u2069]/u.test(value.replace(/[\r\n\t]/g, ""))
  ) {
    throw new Invalid("Use plain text within the length limit.");
  }
  return value.trim().replace(/\s+/g, " ");
}
async function digest(value: string) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)));
}

async function moderate(request: Request, db: D1Database, secret?: string) {
  const credential = request.headers.get("authorization") ?? "";
  if (!secret || secret.length < 32 || !credential.startsWith("Bearer "))
    throw new Invalid("Review access required.", 403);
  const [expected, actual] = await Promise.all([digest(secret), digest(credential.slice(7))]);
  let different = 0;
  for (let i = 0; i < expected.length; i++) different |= expected[i] ^ actual[i];
  if (different) throw new Invalid("Review access required.", 403);
  const data = await readBody(request);
  if (data.action === "list") {
    only(data, "filter", "before");
    const filter = data.filter;
    if (filter !== "reported" && filter !== "all" && filter !== "hidden") throw new Invalid("Invalid view.");
    const before = data.before == null ? Number.MAX_SAFE_INTEGER : id(data.before);
    const { results } = await db
      .prepare(
        `SELECT * FROM (
      SELECT f.id, f.node, f.kind, f.body, f.name, f.created, f.status,
        CASE WHEN f.kind = 'comment' THEN
          (SELECT count(*) FROM feedback_reports WHERE feedback_id = f.id)
        ELSE (SELECT count(*) FROM endorsement_reports WHERE node = f.node) END AS reports
      FROM node_feedback f WHERE f.id < ? AND (? = 'all' OR f.status = ?)
    ) WHERE ? != 'reported' OR reports > 0 ORDER BY id DESC LIMIT 31`,
      )
      .bind(before, filter, filter === "hidden" ? "hidden" : "approved", filter)
      .all();
    return json({ comments: results.slice(0, 30), more: results.length > 30 });
  }
  only(data, "id");
  const key = id(data.id);
  if (data.action === "dismiss") {
    await db.batch([
      db.prepare("DELETE FROM feedback_reports WHERE feedback_id = ?").bind(key),
      db
        .prepare(
          `DELETE FROM endorsement_reports WHERE node =
        (SELECT node FROM node_feedback WHERE id = ? AND kind = 'endorsement')`,
        )
        .bind(key),
    ]);
  } else if (data.action === "hide" || data.action === "restore") {
    await db
      .prepare("UPDATE node_feedback SET status = ? WHERE id = ?")
      .bind(data.action === "hide" ? "hidden" : "approved", key)
      .run();
  } else throw new Invalid("Invalid review action.");
  return json({ ok: true });
}

async function write(db: D1Database, node: string, visitor: string, input: Payload) {
  const now = Date.now();
  const action = input.action;
  if (action === "withdraw") {
    only(input);
    await db.batch([
      db
        .prepare("DELETE FROM node_feedback WHERE kind = 'endorsement' AND node = ? AND visitor = ?")
        .bind(node, visitor),
      db
        .prepare(
          `DELETE FROM endorsement_reports WHERE node = ? AND NOT EXISTS
        (SELECT 1 FROM node_feedback WHERE node = ? AND kind = 'endorsement')`,
        )
        .bind(node, node),
    ]);
  } else if (action === "report-count") {
    only(input);
    const result = await db
      .prepare(
        `INSERT OR IGNORE INTO endorsement_reports (node, visitor, created)
      SELECT ?, ?, ? WHERE EXISTS (SELECT 1 FROM node_feedback WHERE node = ?
        AND status = 'approved' AND kind = 'endorsement' AND visitor <> ?)
      AND (SELECT count(*) FROM endorsement_reports WHERE created > ?) < 120`,
      )
      .bind(node, visitor, now, node, visitor, now - 60000)
      .run();
    if (!result.meta.changes) throw new Invalid("Already reported or unavailable.", 409);
  } else if (action === "remove") {
    only(input, "id");
    const result = await db
      .prepare("DELETE FROM node_feedback WHERE id = ? AND node = ? AND visitor = ? AND kind = 'comment'")
      .bind(id(input.id), node, visitor)
      .run();
    if (!result.meta.changes) throw new Invalid("Comment not found.", 404);
  } else if (action === "report") {
    only(input, "id");
    const result = await db
      .prepare(
        `INSERT OR IGNORE INTO feedback_reports (feedback_id, visitor, created)
      SELECT id, ?, ? FROM node_feedback WHERE id = ? AND node = ? AND kind = 'comment'
      AND status = 'approved' AND visitor <> ? AND
      (SELECT count(*) FROM feedback_reports WHERE created > ?) < 120`,
      )
      .bind(visitor, now, id(input.id), node, visitor, now - 60000)
      .run();
    if (!result.meta.changes) throw new Invalid("Already reported or unavailable.", 409);
  } else if (action === "endorse" || action === "comment") {
    const comment = action === "comment";
    only(input, ...(comment ? ["name", "text"] : []));
    const text = comment ? clean(input.text, 360) : null;
    const name = comment ? clean(input.name ?? "", 42) || null : null;
    if (comment && !text) throw new Invalid("Enter a comment.");
    // Check limits in the same statement as the insert. A browser can endorse
    // each node once. Neither a cookie nor a public display name proves identity.
    const result = await db
      .prepare(
        `INSERT INTO node_feedback (node, visitor, kind, name, body, status, created)
      SELECT ?, ?, ?, ?, ?, 'approved', ?
      WHERE (SELECT count(*) FROM node_feedback WHERE created > ? AND kind = ?) < ?
      AND (SELECT count(*) FROM node_feedback WHERE visitor = ? AND created > ? AND kind = ?) < ?
      ON CONFLICT DO NOTHING`,
      )
      .bind(
        node,
        visitor,
        comment ? "comment" : "endorsement",
        name,
        text,
        now,
        now - 60000,
        comment ? "comment" : "endorsement",
        comment ? 30 : 180,
        visitor,
        now - 30000,
        comment ? "comment" : "endorsement",
        comment ? 1 : 20,
      )
      .run();
    if (
      !result.meta.changes &&
      (comment ||
        !(await db
          .prepare("SELECT id FROM node_feedback WHERE visitor = ? AND node = ? AND kind = 'endorsement'")
          .bind(visitor, node)
          .first()))
    )
      throw new Invalid("Please wait a moment before posting again.", 429);
  } else throw new Invalid("Invalid action.");
}

export async function feedbackRequest(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const node = url.pathname.slice("/api/feedback/".length);
  try {
    if (node !== "review" && !isNode(node)) throw new Invalid("Unknown topic.", 404);
    if (request.method !== "POST" && (request.method !== "GET" || node === "review"))
      throw new Invalid("Method not allowed.", 405);
    const db = env.DB;
    if (!db) throw new Invalid("Feedback is unavailable.", 503);
    if (node === "review") return await moderate(request, db, env.FEEDBACK_REVIEW_KEY);

    const secure = url.protocol === "https:";
    const key = secure ? "__Host-cz_feedback" : "cz_feedback";
    const token = request.headers
      .get("cookie")
      ?.split(/;\s*/)
      .find((item) => item.startsWith(key + "="))
      ?.slice(key.length + 1);
    const known = !!token && /^[a-f0-9-]{36}$/.test(token);
    const visitor = known ? Array.from(await digest(token), (b) => b.toString(16).padStart(2, "0")).join("") : "";
    const canPublish =
      (env.FEEDBACK_REVIEW_KEY?.length ?? 0) >= 32 || ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    if (request.method === "POST") {
      const input = await readBody(request);
      // Establish ownership separately. A post must return the cookie before
      // any data is saved, even when multiple tabs submit for the first time.
      if (input.action === "prepare") {
        only(input);
        const cookie = known
          ? undefined
          : `${key}=${crypto.randomUUID()}; Path=/; HttpOnly; SameSite=Lax; Max-Age=31536000${secure ? "; Secure" : ""}`;
        return json({ ready: true }, 200, cookie);
      }
      if (!canPublish && (input.action === "comment" || input.action === "endorse")) {
        throw new Invalid("New feedback is temporarily unavailable.", 503);
      }
      if (!known) throw new Invalid("Allow cookies and retry so you can manage your feedback.", 428);
      await write(db, node, visitor, input);
    }

    const before =
      request.method === "GET" && url.searchParams.has("before")
        ? id(Number(url.searchParams.get("before")))
        : Number.MAX_SAFE_INTEGER;
    const [summary, entries] = await db.batch([
      db
        .prepare(
          `SELECT count(CASE WHEN status = 'approved' THEN 1 END) AS endorsements,
        max(visitor = ?) AS endorsed, max(visitor = ? AND status = 'hidden') AS hidden,
        EXISTS(SELECT 1 FROM endorsement_reports WHERE node = ? AND visitor = ?) AS flagged
        FROM node_feedback WHERE node = ? AND kind = 'endorsement'`,
        )
        .bind(visitor, visitor, node, visitor, node),
      db
        .prepare(
          `SELECT f.id, f.name, f.body, f.created, (f.visitor = ?) AS mine,
        EXISTS(SELECT 1 FROM feedback_reports WHERE feedback_id = f.id AND visitor = ?) AS reported
        FROM node_feedback f WHERE f.node = ? AND f.kind = 'comment' AND f.status = 'approved'
        AND f.id < ? ORDER BY f.id DESC LIMIT 11`,
        )
        .bind(visitor, visitor, node, before),
    ]);
    const totals = summary.results[0] as {
      endorsements: number;
      endorsed: number | null;
      hidden: number | null;
      flagged: number;
    };
    return json(
      {
        endorsements: totals.endorsements,
        endorsed: !!totals.endorsed,
        hidden: !!totals.hidden,
        flagged: !!totals.flagged,
        canPublish,
        ready: known,
        comments: entries.results.slice(0, 10),
        more: entries.results.length > 10,
      },
      200,
    );
  } catch (err) {
    if (err instanceof Invalid) return json({ error: err.message }, err.status);
    return json({ error: "Feedback is unavailable. Try again later." }, 503);
  }
}
