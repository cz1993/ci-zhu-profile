"use client";

import { useRef, useState } from "react";
import { nodeInfo, type NodeId } from "@/content/universe";
import type { Comment } from "../node-feedback";

type Entry = Pick<Comment, "id" | "created" | "name"> & {
  kind: "endorsement" | "comment";
  body: string | null;
  status: "approved" | "hidden";
  reports: number;
  node: NodeId;
};

export function Review() {
  const token = useRef("");
  const [filter, setFilter] = useState("reported");
  const [entries, show] = useState<Entry[]>();
  const [message, notify] = useState("");
  const [more, setMore] = useState(false);
  const [busy, wait] = useState(false);

  async function post(input: object) {
    const response = await fetch("/api/feedback/review", {
      method: "POST",
      cache: "no-store",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + token.current },
      body: JSON.stringify(input),
    });
    if (!response.ok) throw new Error("Review unavailable. Check your access and try again.");
    return response.json() as Promise<{ comments: Entry[]; more: boolean }>;
  }
  async function load(next = filter, action?: string, id?: number, before?: number) {
    wait(true);
    notify("");
    try {
      if (action) await post({ action, id });
      const result = await post({ action: "list", filter: next, before });
      show(before ? [...(entries ?? []), ...result.comments] : result.comments);
      setFilter(next);
      setMore(result.more);
      if (action) notify("Updated.");
    } catch {
      notify("Review unavailable. Check your access and try again.");
    } finally {
      wait(false);
    }
  }
  return (
    <div className="feedback">
      {entries ? (
        <>
          <div className="feedback-actions">
            {["reported", "all", "hidden"].map((f) => (
              <button disabled={busy} key={f} aria-pressed={f === filter} onClick={() => load(f)}>
                {f[0].toUpperCase() + f.slice(1)}
              </button>
            ))}
            <button
              disabled={busy}
              onClick={() => {
                token.current = "";
                show(undefined);
                notify("");
              }}
            >
              Lock
            </button>
          </div>
          {!entries.length && <p>No feedback in this view.</p>}
          {entries.map((entry) => (
            <article className="public-comment" key={entry.id}>
              <strong>
                {nodeInfo(entry.node).label} · {entry.kind === "comment" ? entry.name || "Guest" : "Endorsement"}
              </strong>
              {entry.body && <p>{entry.body}</p>}
              <span>
                {entry.reports} {entry.kind === "comment" ? "comment" : "count"} reports ·{" "}
                {entry.status === "approved" ? "Public" : "Hidden"} · {new Date(entry.created).toLocaleString()}
              </span>
              <div>
                <button
                  disabled={busy}
                  onClick={() => load(filter, entry.status === "hidden" ? "restore" : "hide", entry.id)}
                >
                  {entry.status === "hidden" ? "Restore" : "Hide " + entry.kind}
                </button>
                {!!entry.reports && (
                  <button disabled={busy} onClick={() => load(filter, "dismiss", entry.id)}>
                    Dismiss {entry.kind === "comment" ? "comment" : "count"} reports
                  </button>
                )}
              </div>
            </article>
          ))}
          {more && (
            <button disabled={busy} onClick={() => load(filter, undefined, undefined, entries.at(-1)?.id)}>
              More feedback
            </button>
          )}
        </>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            token.current = String(new FormData(event.currentTarget).get("token"));
            event.currentTarget.reset();
            load();
          }}
        >
          <label>
            Owner review key
            <input type="password" required name="token" autoComplete="off" />
          </label>
          <button className="button" disabled={busy}>
            Review feedback
          </button>
        </form>
      )}
      <p role="status">{message}</p>
    </div>
  );
}
