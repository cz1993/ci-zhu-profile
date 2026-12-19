import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import { after, before, beforeEach, test } from "node:test";
import { Miniflare } from "miniflare";
import worker from "../dist/server/index.js";

const origin = "https://ci-zhu.com";
const reviewKey = randomUUID();
let runtime;
let db;

before(async () => {
  runtime = new Miniflare({
    modules: true,
    script: 'export default { fetch() { return new Response("test database"); } };',
    compatibilityDate: "2026-05-15",
    d1Databases: ["DB"],
  });
  db = await runtime.getD1Database("DB");
  const directory = new URL("../drizzle/", import.meta.url);
  for (const name of (await readdir(directory)).filter((name) => name.endsWith(".sql")).sort()) {
    const sql = await readFile(new URL(name, directory), "utf8");
    for (const statement of sql.split("--> statement-breakpoint")) {
      if (statement.trim()) await db.prepare(statement).run();
    }
  }
});
after(async () => {
  await runtime?.dispose();
});
beforeEach(async () => {
  await db.batch([
    db.prepare("DELETE FROM feedback_reports"),
    db.prepare("DELETE FROM endorsement_reports"),
    db.prepare("DELETE FROM node_feedback"),
  ]);
});

async function call(topic, { action, cookie, headers = {}, method, raw, env = {} } = {}) {
  const post = action !== undefined || raw !== undefined;
  const request = new Request(origin + "/api/feedback/" + topic, {
    method: method ?? (post ? "POST" : "GET"),
    headers: {
      ...(post ? { origin, "Content-Type": "application/json" } : {}),
      ...(cookie ? { cookie } : {}),
      ...headers,
    },
    body: post ? (raw ?? JSON.stringify(action)) : undefined,
  });
  const response = await worker.fetch(
    request,
    { DB: db, FEEDBACK_REVIEW_KEY: reviewKey, ...env },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
  return {
    status: response.status,
    headers: response.headers,
    cookie: response.headers.get("set-cookie")?.split(";")[0] ?? cookie,
    data: await response.json(),
  };
}
const prepare = (topic, cookie) => call(topic, { action: { action: "prepare" }, cookie });
async function post(topic, action, cookie) {
  return call(topic, { action, cookie: cookie || (await prepare(topic)).cookie });
}
const review = (action, headers = {}, env) =>
  call("review", {
    action,
    headers: { Authorization: "Bearer " + reviewKey, ...headers },
    env,
  });

// All records are synthetic and live only in the disposable Miniflare database.
test("endorsements publish immediately, belong to a browser, and stay with a stable topic", async () => {
  const session = await prepare("graph-theory");
  const first = await post("graph-theory", { action: "endorse" }, session.cookie);
  assert.equal(first.status, 200);
  assert.equal(first.data.endorsements, 1);
  assert.equal(first.data.endorsed, true);
  assert.match(first.cookie, /^__Host-cz_feedback=[a-f0-9-]{36}$/);
  assert.match(session.headers.get("set-cookie"), /HttpOnly; SameSite=Lax/);
  assert.match(session.headers.get("set-cookie"), /; Secure$/);
  assert.equal(first.headers.get("cache-control"), "private, no-store");
  assert.equal(first.headers.get("x-robots-tag"), "noindex");
  const duplicate = await post("graph-theory", { action: "endorse" }, first.cookie);
  assert.equal(duplicate.status, 200);
  assert.equal(duplicate.data.endorsements, 1);
  const other = await post("graph-theory", { action: "endorse" });
  assert.equal(other.data.endorsements, 2);
  assert.equal((await call("graph-theory")).data.endorsed, false);
  assert.equal((await call("optimization", { cookie: first.cookie })).data.endorsements, 0);
  assert.equal((await call("graph-theory", { cookie: first.cookie })).data.endorsed, true);
  const removed = await post("graph-theory", { action: "withdraw" }, first.cookie);
  assert.equal(removed.data.endorsements, 1);
  assert.equal(removed.data.endorsed, false);
  assert.equal((await call("graph-theory", { cookie: other.cookie })).data.endorsed, true);
  const stored = await db.prepare("SELECT visitor FROM node_feedback").first();
  assert.match(stored.visitor, /^[a-f0-9]{64}$/);
  assert.ok(!JSON.stringify(first.data).includes("visitor"));
});

test("comments appear immediately and only their originating browser can remove them", async () => {
  const text = '<script>alert("test")</script> is plain text';
  const posted = await post("graph-theory", { action: "comment", name: "  Test   visitor  ", text });
  assert.equal(posted.status, 200);
  assert.equal(posted.data.comments.length, 1);
  const comment = posted.data.comments[0];
  assert.equal(comment.name, "Test visitor");
  assert.equal(comment.body, text);
  assert.equal(comment.mine, 1);
  assert.deepEqual(Object.keys(comment).sort(), ["body", "created", "id", "mine", "name", "reported"]);
  const publicView = await call("graph-theory");
  assert.equal(publicView.data.comments[0].body, text);
  assert.equal(publicView.data.comments[0].mine, 0);
  assert.equal((await post("graph-theory", { action: "remove", id: comment.id })).status, 404);
  assert.equal((await post("optimization", { action: "remove", id: comment.id }, posted.cookie)).status, 404);
  assert.equal((await post("graph-theory", { action: "report", id: comment.id }, posted.cookie)).status, 409);
  const removed = await post("graph-theory", { action: "remove", id: comment.id }, posted.cookie);
  assert.equal(removed.status, 200);
  assert.deepEqual(removed.data.comments, []);
  assert.deepEqual((await call("graph-theory")).data.comments, []);
});

test("another visitor can report a comment and the owner can hide, restore and dismiss it", async () => {
  const posted = await post("graph-theory", { action: "comment", text: "Synthetic feedback for moderation." });
  const id = posted.data.comments[0].id;
  const reporter = await post("graph-theory", { action: "report", id });
  assert.equal(reporter.status, 200);
  assert.equal(reporter.data.comments[0].reported, 1);
  assert.equal((await post("graph-theory", { action: "report", id }, reporter.cookie)).status, 409);
  let queue = await review({ action: "list", filter: "reported" });
  assert.equal(queue.status, 200);
  assert.equal(queue.data.comments[0].reports, 1);
  assert.equal(queue.data.comments[0].id, id);
  assert.equal(queue.data.more, false);
  assert.equal((await review({ action: "hide", id })).status, 200);
  assert.deepEqual((await call("graph-theory")).data.comments, []);
  assert.equal((await review({ action: "list", filter: "hidden" })).data.comments[0].id, id);
  assert.equal((await review({ action: "restore", id })).status, 200);
  assert.equal((await call("graph-theory")).data.comments[0].id, id);
  assert.equal((await review({ action: "dismiss", id })).status, 200);
  assert.deepEqual((await review({ action: "list", filter: "reported" })).data.comments, []);
  await post("graph-theory", { action: "report", id }, reporter.cookie);
  await post("graph-theory", { action: "remove", id }, posted.cookie);
  assert.equal((await db.prepare("SELECT count(*) AS total FROM feedback_reports").first()).total, 0);
});

test("moderation requires a configured server key and rejects spoofed identity headers", async () => {
  const input = { action: "list", filter: "all" };
  assert.equal((await call("review", { action: input })).status, 403);
  assert.equal((await review(input, { Authorization: "Bearer incorrect" })).status, 403);
  assert.equal((await review(input, {}, { FEEDBACK_REVIEW_KEY: undefined })).status, 403);
  assert.equal((await review(input, {}, { FEEDBACK_REVIEW_KEY: "short" })).status, 403);
  assert.equal(
    (
      await call("review", {
        action: input,
        headers: { "oai-authenticated-user-email": "test@example.invalid", "oai-authenticated-user-id": "owner" },
      })
    ).status,
    403,
  );
  assert.equal((await call("review")).status, 405);
  assert.equal((await review({ action: "list", filter: "unknown" })).status, 400);
  assert.equal((await review({ action: "destroy", id: 1 })).status, 400);
  assert.equal((await review({ action: "hide", id: "1" })).status, 400);
});

test("writes reject invalid topics, origins, methods, malformed JSON and excessive content", async () => {
  assert.equal((await post("not-a-topic", { action: "endorse" })).status, 404);
  assert.equal((await call("graph-theory", { method: "DELETE" })).status, 405);
  assert.equal(
    (
      await call("graph-theory", {
        action: { action: "endorse" },
        headers: { origin: "https://example.invalid" },
      })
    ).status,
    403,
  );
  assert.equal(
    (
      await call("graph-theory", {
        action: { action: "endorse" },
        headers: { "Content-Type": "text/plain" },
      })
    ).status,
    415,
  );
  for (const raw of ["{", "null", "[]", "true"]) {
    assert.equal((await call("graph-theory", { raw })).status, 400);
  }
  assert.equal((await call("graph-theory", { raw: "x".repeat(2049) })).status, 413);
  for (const input of [
    { action: "comment", text: "   " },
    { action: "comment", text: "x".repeat(361) },
    { action: "comment", text: "test", name: "x".repeat(43) },
    { action: "comment", text: "hidden\u202etext" },
    { action: "comment", text: "test\u0000" },
    { action: "endorse", name: "unexpected" },
    { action: "remove", id: 0 },
    { action: "remove", id: "1" },
    { action: "report", id: -1 },
    { action: "unknown" },
  ])
    assert.equal((await post("graph-theory", input)).status, 400);
  assert.equal((await call("graph-theory?before=invalid")).status, 400);
  assert.equal((await db.prepare("SELECT count(*) AS total FROM node_feedback").first()).total, 0);
});

test("comment throttling applies across topics for the same browser", async () => {
  const first = await post("graph-theory", { action: "comment", text: "Synthetic first comment." });
  const second = await post(
    "optimization",
    { action: "comment", text: "Synthetic second comment." },
    first.cookie,
  );
  assert.equal(first.status, 200);
  assert.equal(second.status, 429);
  assert.deepEqual((await call("optimization")).data.comments, []);
});

test("public and owner pagination return each visible comment once", async () => {
  await db.batch(
    Array.from({ length: 32 }, (_, i) =>
      db
        .prepare(
          "INSERT INTO node_feedback (node, visitor, kind, body, status, created) VALUES (?, ?, 'comment', ?, 'approved', ?)",
        )
        .bind("graph-theory", "synthetic-pagination-" + i, "Synthetic archived comment " + i, 1000 + i),
    ),
  );
  const seen = [];
  let page = await call("graph-theory");
  while (true) {
    assert.equal(page.status, 200);
    assert.ok(page.data.comments.length <= 10);
    seen.push(...page.data.comments.map((comment) => comment.id));
    if (!page.data.more) break;
    page = await call("graph-theory?before=" + seen.at(-1));
  }
  assert.equal(seen.length, 32);
  assert.equal(new Set(seen).size, 32);
  assert.deepEqual(
    seen,
    [...seen].sort((a, b) => b - a),
  );
  const first = await review({ action: "list", filter: "all" });
  assert.equal(first.data.comments.length, 30);
  assert.equal(first.data.more, true);
  const last = await review({ action: "list", filter: "all", before: first.data.comments.at(-1).id });
  assert.equal(last.data.comments.length, 2);
  assert.equal(last.data.more, false);
  assert.equal(new Set([...first.data.comments, ...last.data.comments].map((comment) => comment.id)).size, 32);
});

test("missing and failed database bindings return availability errors without stack details", async () => {
  for (const DB of [
    undefined,
    {
      prepare() {
        throw new Error("Synthetic private database error");
      },
    },
  ]) {
    const result = await call("graph-theory", { env: { DB } });
    assert.equal(result.status, 503);
    assert.equal(result.headers.get("cache-control"), "private, no-store");
    assert.match(result.data.error, /unavailable/i);
    assert.doesNotMatch(JSON.stringify(result.data), /Synthetic|stack|visitor/);
  }
});

test("a reported count allows review of individual endorsements and preserves withdrawal", async () => {
  const a = await post("mlops", { action: "endorse" });
  assert.equal((await post("mlops", { action: "report-count" }, a.cookie)).status, 409);
  const b = await post("mlops", { action: "endorse" });
  const flagged = await post("mlops", { action: "report-count" });
  assert.equal(flagged.data.flagged, true);
  assert.equal((await post("mlops", { action: "report-count" }, flagged.cookie)).status, 409);
  const queue = await review({ action: "list", filter: "reported" });
  assert.equal(queue.data.comments.length, 2);
  const { id, kind } = queue.data.comments[0];
  assert.equal(kind, "endorsement");
  await review({ action: "hide", id });
  assert.equal((await call("mlops")).data.endorsements, 1);
  assert.equal((await call("mlops", { cookie: b.cookie })).data.hidden, true);
  await review({ action: "restore", id });
  assert.equal((await call("mlops")).data.endorsements, 2);
  await review({ action: "dismiss", id });
  assert.equal((await review({ action: "list", filter: "reported" })).data.comments.length, 0);
  await review({ action: "hide", id });
  assert.equal((await post("mlops", { action: "withdraw" }, b.cookie)).data.endorsed, false);
});

test("hosted sites require owner controls before accepting new feedback", async () => {
  const env = { FEEDBACK_REVIEW_KEY: undefined };
  assert.equal((await call("spark", { env })).data.canPublish, false);
  for (const action of [{ action: "comment", text: "Unavailable" }, { action: "endorse" }]) {
    assert.equal((await call("spark", { action, env })).status, 503);
  }
});

test("concurrent first writes require a confirmed cookie and cannot replace each other's owner", async () => {
  const actions = ["ms-fabric", "spark"].map((topic) => ({ topic, action: { action: "endorse" } }));
  const attempts = await Promise.all(actions.map(({ topic, action }) => call(topic, { action })));
  for (const response of attempts) {
    assert.equal(response.status, 428);
    assert.equal(response.headers.get("set-cookie"), null);
  }
  assert.equal((await db.prepare("SELECT count(*) AS total FROM node_feedback").first()).total, 0);
  const first = await prepare("ms-fabric");
  const second = await prepare("spark", first.cookie);
  assert.equal(second.headers.get("set-cookie"), null);
  assert.equal((await call("ms-fabric", { action: { action: "comment", text: "Cookie blocked" } })).status, 428);
  const saved = await Promise.all(actions.map(({ topic, action }) => post(topic, action, first.cookie)));
  for (const response of saved) {
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("set-cookie"), null);
  }
  for (const { topic } of actions) {
    assert.equal((await call(topic, { cookie: first.cookie })).data.endorsed, true);
    assert.equal((await post(topic, { action: "withdraw" }, first.cookie)).data.endorsements, 0);
  }
});
