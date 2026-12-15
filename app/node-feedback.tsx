"use client";

import { useEffect, useState } from "react";
import type { NodeId } from "@/content/universe";
import { Icon } from "./icons";

export type Comment = {
  id: number;
  name: string | null;
  body: string;
  created: number;
  mine: number;
  reported: number;
};
type Feedback = {
  endorsements: number;
  endorsed: boolean;
  hidden: boolean;
  flagged: boolean;
  canPublish: boolean;
  ready: boolean;
  comments: Comment[];
  more: boolean;
};

async function request<T = Feedback>(
  topic: NodeId,
  action?: object,
  before?: number,
  signal?: AbortSignal,
): Promise<T> {
  if (location.protocol === "file:")
    throw new Error("This file is a read-only preview. Open the connected site for visitor feedback.");
  const path = "/api/feedback/" + topic + (before ? "?before=" + before : "");
  const response = await fetch(path, {
    method: action ? "POST" : "GET",
    cache: "no-store",
    signal,
    headers: action ? { "Content-Type": "application/json" } : undefined,
    body: action ? JSON.stringify(action) : undefined,
  });
  if (!response.headers.get("Content-Type")?.includes("application/json")) {
    throw new Error("Visitor feedback is unavailable.");
  }
  const result = (await response.json()) as T & { error?: string };
  if (!response.ok) throw new Error(result.error || "Feedback is unavailable.");
  return result;
}

// Only the first write needs to establish the anonymous browser cookie.
// A Web Lock serializes that step across tabs on the same origin.
async function prepareBrowser(topic: NodeId) {
  const prepare = () => request<{ ready: boolean }>(topic, { action: "prepare" });
  if (!navigator.locks) {
    throw new Error(
      "This browser cannot coordinate feedback across tabs. Open the site in a current browser over HTTPS to post.",
    );
  }
  await navigator.locks.request("cz-feedback-cookie", prepare);
}

function useFeedback(topic: NodeId, preview = false) {
  const [data, setData] = useState<Feedback>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    const abort = new AbortController();
    const timer = setTimeout(
      () => {
        request(topic, undefined, undefined, abort.signal)
          .then((result) => {
            if (!abort.signal.aborted) {
              setData(result);
              setError("");
            }
          })
          .catch((err) => {
            if (!abort.signal.aborted) setError(err.message);
          });
      },
      preview ? 160 : 0,
    );
    return () => {
      clearTimeout(timer);
      abort.abort();
    };
  }, [topic, preview, revision]);

  async function submit(action?: object, before?: number) {
    if (busy) return false;
    setBusy(true);
    setError("");
    try {
      if (action && !data?.ready) await prepareBrowser(topic);
      const update = await request(topic, action, before);
      setData((previous) =>
        before && previous ? { ...update, comments: [...previous.comments, ...update.comments] } : update,
      );
      return true;
    } catch (err) {
      setData((previous) => previous && { ...previous, ready: false });
      setError(err instanceof Error ? err.message : "Could not save. Please try again.");
      return false;
    } finally {
      setBusy(false);
    }
  }
  return { data, error, busy, submit, retry: () => setRevision((r) => r + 1) };
}

const count = (n: number) => (n === 1 ? "1 endorsement" : n + " endorsements");

export function FeedbackPreview({ topic }: { topic: NodeId }) {
  const { data, error } = useFeedback(topic, true);
  const latest = data?.comments[0];
  if (error) return location.protocol === "file:" ? null : <small>Visitor feedback unavailable</small>;
  if (!data) return <small>Loading feedback…</small>;
  return (
    <>
      <small>
        <Icon name="endorse" size={15} />
        {count(data.endorsements)}
        {!latest && " · No comments yet"}
      </small>
      {latest && (
        <blockquote>
          {latest.name ?? "Guest"} · {latest.body}
        </blockquote>
      )}
    </>
  );
}

export function NodeFeedback({ topic, title }: { topic: NodeId; title: string }) {
  const { data, busy, error, submit, retry } = useFeedback(topic);
  const [writing, write] = useState(false);
  const [notice, notify] = useState("");
  const [confirm, remove] = useState<number>();
  const [draft, setDraft] = useState("");
  const [name, setName] = useState("");
  async function act(action: string, id?: number) {
    notify("");
    if (await submit(action === "comment" ? { action, text: draft, name } : { action, id })) {
      if (action === "comment") {
        setDraft("");
        write(false);
        notify("Your comment is public.");
      }
      if (action === "report" || action === "report-count") notify("Reported for review.");
      if (action === "remove") notify("Comment removed.");
      remove(undefined);
    }
  }
  if (error && location.protocol === "file:") {
    return (
      <p className="offline-note">
        This offline copy shows the full map. Open the connected site to endorse a topic or read visitor comments.
      </p>
    );
  }
  return (
    <section className="feedback" aria-label={"Visitor feedback for " + title}>
      {data && (
        <>
          <div className="feedback-actions">
            <button
              type="button"
              aria-pressed={data.endorsed}
              disabled={busy || (!data.canPublish && !data.endorsed)}
              title={data.endorsed ? "Withdraw endorsement" : "Endorse this topic"}
              onClick={() => act(data.endorsed ? "withdraw" : "endorse")}
            >
              <Icon name="endorse" size={18} />
              {data.endorsed ? "Endorsed" : "Endorse"} <b>{data.endorsements}</b>
            </button>
            <button
              type="button"
              disabled={!data.canPublish}
              aria-expanded={writing}
              onClick={() => write(!writing)}
            >
              <Icon name="comment" size={18} />
              {writing ? "Cancel" : "Comment"}
            </button>
          </div>
          {!data.canPublish && <p>New feedback is temporarily unavailable.</p>}
          {data.hidden && <p>Your endorsement is hidden from the public count.</p>}
          {writing && (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                act("comment");
              }}
            >
              <label>
                Display name (optional)
                <input
                  value={name}
                  maxLength={42}
                  placeholder="Guest"
                  onChange={(event) => setName(event.target.value)}
                />
              </label>
              <label>
                Comment
                <textarea
                  rows={3}
                  maxLength={360}
                  required
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                />
              </label>
              <p>Posts immediately. Leave out private details. Use this browser to remove your comment.</p>
              <button className="button" disabled={!draft.trim() || busy}>
                Post publicly
              </button>
            </form>
          )}
        </>
      )}
      {!data && !error && <p>Loading feedback…</p>}
      {error && (
        <p role="alert">
          {error} {!data && location.protocol !== "file:" && <button onClick={retry}>Try again</button>}
        </p>
      )}
      <span role="status">{notice}</span>
      {data?.comments.map((comment) => (
        <div key={comment.id} className="public-comment">
          <header>
            <strong>{comment.name || "Guest"}</strong>
            <time dateTime={new Date(comment.created).toISOString()}>
              {new Date(comment.created).toLocaleDateString("en-CA")}
            </time>
          </header>
          <p>{comment.body}</p>
          {comment.mine ? (
            confirm === comment.id ? (
              <>
                <button disabled={busy} onClick={() => act("remove", comment.id)}>
                  Confirm removal
                </button>
                <button onClick={() => remove(undefined)}>Cancel</button>
              </>
            ) : (
              <button onClick={() => remove(comment.id)}>Remove</button>
            )
          ) : (
            <button disabled={busy || !!comment.reported} onClick={() => act("report", comment.id)}>
              {comment.reported ? "Reported" : "Report"}
            </button>
          )}
        </div>
      ))}
      {data?.more && (
        <button disabled={busy} onClick={() => submit(undefined, data.comments.at(-1)?.id)}>
          Earlier comments
        </button>
      )}
      {data && (
        <p className="feedback-note">
          Endorsements count browsers. Display names are unverified. A cookie lets you manage your feedback.
          {data.endorsements > Number(data.endorsed && !data.hidden) && (
            <>
              {" "}
              <button disabled={busy || data.flagged} onClick={() => act("report-count")}>
                {data.flagged ? "Count reported" : "Report count"}
              </button>
            </>
          )}
        </p>
      )}
    </section>
  );
}
