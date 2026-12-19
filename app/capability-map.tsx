"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  connectionsFor,
  isKnowledge,
  isNode,
  nodeIds,
  nodeInfo,
  outcomeLink,
  outcomes,
  topicLink,
  type NodeId,
} from "@/content/universe";
import { foundations } from "@/content/foundations";
import { AcademicNotes } from "./academic-notes";
import { findPath } from "./traversal.mjs";
import { evidence, paths } from "@/content/connections";
import { Icon } from "./icons";
import { useHydrated } from "./use-hydrated";
import { NodeFeedback } from "./node-feedback";
import { Graph } from "./graph";
import { ThemeToggle } from "./theme-toggle";
import { edges } from "./network";
import { NetworkSymbols, NodeMark } from "./network-symbols";

const kinds = ["Knowledge", "Experience", "Outcome"] as const;
function Legend() {
  return (
    <div className="graph-legend" aria-label="Types of nodes">
      {kinds.map((kind) => (
        <span key={kind} data-kind={kind}>
          <NodeMark kind={kind} />
          {kind}
        </span>
      ))}
    </div>
  );
}

const searchable = (s: string) =>
  s
    .toLowerCase()
    .replaceAll("–", "-")
    .replaceAll("×", "x")
    .replaceAll(/\bx(\d+)\b/g, "$1x")
    .replaceAll("colour", "color")
    .replaceAll(/(?<=\d),(?=\d)|(?<=\d)\+/g, "")
    .trim();

const searchIndex = nodeIds.map((id) => {
  const { title, label, kind, detail } = nodeInfo(id);
  const study = isKnowledge(id) ? foundations[id].sections.flat().join(" ") : "";
  return { id, name: searchable(label), text: searchable([title, label, kind, id, detail, study].join(" ")) };
});

function Search({ choose }: { choose: (id: NodeId) => void }) {
  const [query, search] = useState("");
  const term = searchable(query);
  const results = term
    ? searchIndex
        .filter(({ text }) => text.includes(term))
        .sort((a, b) => Number(b.name.includes(term)) - Number(a.name.includes(term)))
        .map(({ id }) => id)
    : [];
  function pick(id: NodeId) {
    search("");
    choose(id);
  }
  return (
    <div
      className="graph-search"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) search("");
      }}
    >
      <Icon name="search" size={18} />
      <input
        type="search"
        value={query}
        placeholder="Search skills and results"
        aria-label="Search skills and results"
        onChange={(e) => search(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && results.length) pick(results[0]);
          if (e.key === "Escape" && query) {
            e.preventDefault();
            search("");
          }
        }}
      />
      {term && (
        <div className="suggestions">
          {!results.length && <p>No matches. Try “graph” or “Azure”.</p>}
          {results.map((id) => (
            <button key={id} onMouseDown={(e) => e.preventDefault()} onClick={() => pick(id)}>
              <strong>{nodeInfo(id).label}</strong>
              <span>{nodeInfo(id).kind}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ColorKey() {
  return (
    <details className="color-key">
      <summary>Why three colors?</summary>
      <p>
        A proper vertex coloring assigns different colors to adjacent vertices. Every edge on this map joins
        different types, so three colors suffice. The map contains a triangle, which requires at least three
        colors. Its chromatic number is therefore three.
      </p>
      <ul>
        <li>
          <span>
            <NodeMark kind="Knowledge" />
            <i />
            <NodeMark kind="Experience" />
          </span>
          A concept behind a practice
        </li>
        <li>
          <span>
            <NodeMark kind="Experience" />
            <i />
            <NodeMark kind="Outcome" />
          </span>
          A practice related to a result
        </li>
        <li>
          <span>
            <NodeMark kind="Outcome" />
            <i />
            <NodeMark kind="Knowledge" />
          </span>
          A way to think about the result
        </li>
      </ul>
    </details>
  );
}

function Directory({ choose }: { choose: (id: NodeId) => void }) {
  return (
    <div className="directory">
      <p className="eyebrow">Explore {nodeIds.length} nodes</p>
      <h3>How my work connects</h3>
      <p>
        Pick a result to see the ideas and tools behind it. Or start with a skill and follow it across projects.
      </p>
      <ColorKey />
      {[...kinds].reverse().map((kind) => {
        const ids = nodeIds.filter((id) => nodeInfo(id).kind === kind);
        return (
          <details key={kind} open={kind === "Outcome"}>
            <summary data-kind={kind}>
              {kind} <small>{ids.length}</small>
            </summary>
            {ids.map((id) => (
              <button key={id} onClick={() => choose(id)}>
                {nodeInfo(id).label}
              </button>
            ))}
          </details>
        );
      })}
    </div>
  );
}

function Details({
  selected,
  choose,
  close,
}: {
  selected: NodeId;
  choose: (id: NodeId) => void;
  close: () => void;
}) {
  const item = nodeInfo(selected);
  const routes = connectionsFor(selected);
  const outcome = item.kind === "Outcome" ? routes[0].outcome : undefined;
  const delivery = selected === "agent-workflows" && routes.find((r) => r.outcome.id === "agent-delivery");
  const path = outcome && "caseId" in outcome ? paths.find((p) => p.id === outcome.caseId) : null;
  return (
    <>
      <div aria-live="polite">
        <p className="eyebrow" data-kind={item.kind}>
          {item.kind}
        </p>
        <h3>{item.title}</h3>
        {!isKnowledge(selected) && <p>{item.detail}</p>}
        {outcome && (
          <a className="text-link" onClick={close} href={outcomeLink(outcome)}>
            {"caseId" in outcome ? "Read the case study" : "View the public project"}
          </a>
        )}
        {delivery && (
          <a className="text-link" onClick={close} href={outcomeLink(delivery.outcome)}>
            How I coordinated eight AI agents
          </a>
        )}
      </div>
      {isKnowledge(selected) && <AcademicNotes id={selected} />}
      {selected === "graph-theory" && <ColorKey />}
      <NodeFeedback key={selected} topic={selected} title={item.label} />
      <h4>{outcome ? "Related skills and concepts" : "Connections to my work"}</h4>
      {routes.map(({ outcome, skill, idea, reason }) => (
        <div className="connection" key={outcome.id + "/" + skill}>
          <div>
            {[idea, skill, outcome.id]
              .filter((id) => id !== selected)
              .map((id) => (
                <button key={id} data-kind={nodeInfo(id).kind} onClick={() => choose(id)}>
                  {nodeInfo(id).label}
                </button>
              ))}
          </div>
          <p>{reason}</p>
        </div>
      ))}
      {path && (
        <>
          <h4>Related qualifications</h4>
          <div className="related-credentials">
            {evidence(path).credentials.map((item) => (
              <a key={item.id} href={"#" + item.id} onClick={close}>
                {item.short}
              </a>
            ))}
            <a href="#education" onClick={close}>
              Education
            </a>
          </div>
        </>
      )}
    </>
  );
}

const methods = ["BFS", "DFS"] as const;
type Method = (typeof methods)[number];
const toOptimization = (method: Method) =>
  findPath(edges, nodeIds.indexOf("graph-theory"), nodeIds.indexOf("optimization"), method).map(
    (index) => nodeIds[index],
  );
const pathsToOptimization = { BFS: toOptimization("BFS"), DFS: toOptimization("DFS") };

function SearchExample({ method, change }: { method?: Method; change: (next?: Method) => void }) {
  const path = method && pathsToOptimization[method];
  return (
    <div className="search-example" data-active={method || undefined}>
      <div>
        <strong>Graph theory → Optimization</strong>
        <div className="switcher" role="group" aria-label="Compare graph searches">
          <button aria-pressed={!method} onClick={() => change()}>
            Overview
          </button>
          {methods.map((m) => (
            <button key={m} aria-pressed={method === m} onClick={() => change(m)}>
              {m}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite">
        {path && (
          <p className="path-result">
            {path.length - 1} links · {path.map((id) => nodeInfo(id).label).join(" → ")}
          </p>
        )}
        <p>
          {method === "BFS"
            ? "Breadth-first search explores one layer at a time. With equal link weights, this path has the fewest links."
            : method === "DFS"
              ? "Depth-first search follows a branch before backtracking. Its first path depends on neighbour order and can be longer."
              : "Both searches use the same neighbour order. Each undirected link counts as one step. The paths show conceptual connections."}
        </p>
      </div>
    </div>
  );
}

// Keep the guided view separate from the visitor's selection and feedback.
function OutcomeTour({ paused, inspect }: { paused: boolean; inspect: (id: NodeId) => void }) {
  const [index, setIndex] = useState(0);
  const [reading, setReading] = useState(false);
  const next = useCallback(() => setIndex((i) => (i + 1) % outcomes.length), []);
  const current = outcomes[index];
  const mounted = useHydrated();
  return (
    <>
      <div className="drawing-caption">
        <span>Capability map</span>
        <span className="sr-only">
          {nodeIds.length} nodes · {edges.length} links
        </span>
        {mounted && (
          <div
            className="tour-controls"
            role="group"
            aria-label="Browse outcomes"
            onFocus={(e) => setReading(e.target.matches(":focus-visible"))}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setReading(false);
            }}
          >
            <button
              aria-label="Previous outcome"
              onClick={() => setIndex((i) => (i + outcomes.length - 1) % outcomes.length)}
            >
              <Icon name="previous" size={18} />
            </button>
            <button className="tour-title" aria-haspopup="dialog" onClick={() => inspect(current.id)}>
              <span aria-live={reading ? "polite" : "off"}>
                <span key={current.id}>{current.label}</span>
              </span>
            </button>
            <button aria-label="Next outcome" onClick={next}>
              <Icon name="next" size={18} />
            </button>
          </div>
        )}
        <span className="tour-index" aria-hidden="true">
          {String(index + 1).padStart(2, "0")} / {outcomes.length}
        </span>
      </div>
      <Graph paused={paused || reading} spotlight={current.id} advance={next} choose={inspect} />
    </>
  );
}

export function CapabilityMap() {
  const modal = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const mounted = useHydrated();
  const [selected, setSelected] = useState<NodeId>();
  const [motionPreference, setMotionPreference] = useState(true);
  const [manualPause, pause] = useState<boolean>();
  const paused = manualPause ?? motionPreference;
  const [expanded, expand] = useState(false);
  const [method, setMethod] = useState<Method>();

  function inspect(id?: NodeId) {
    if (location.hash.startsWith("#map-")) {
      const hash = id ? "#map-" + id : "";
      history.replaceState(history.state, "", location.pathname + location.search + hash);
    }
    setMethod(undefined);
    setSelected(id);
    expand(true);
    if (!modal.current?.open) modal.current?.showModal();
    modal.current?.scrollTo(0, 0);
    panel.current?.scrollTo(0, 0);
  }
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setMotionPreference(motion.matches);
      if (motion.matches) pause((current) => (current === false ? undefined : current));
    };
    update();
    motion.addEventListener("change", update);
    function deepLink() {
      const id = location.hash.slice(5);
      if (location.hash.startsWith("#map-") && isNode(id)) inspect(id);
    }
    deepLink();
    window.addEventListener("hashchange", deepLink);
    return () => {
      motion.removeEventListener("change", update);
      window.removeEventListener("hashchange", deepLink);
    };
  }, []);
  function close() {
    modal.current?.close();
  }
  const toggle = (
    <button
      type="button"
      className="pause"
      aria-label={paused ? "Play animation" : "Pause animation"}
      onClick={() => pause(!paused)}
    >
      <Icon name={paused ? "play" : "pause"} size={15} />
    </button>
  );
  return (
    <div className="map" aria-label="Explore knowledge, experience and outcomes" role="region">
      <NetworkSymbols />
      <OutcomeTour paused={paused || expanded} inspect={inspect} />
      <div className="map-controls">
        <Legend />
        {mounted && (
          <div className="explore-controls">
            <button className="expand-map" aria-haspopup="dialog" onClick={() => inspect()}>
              <Icon name="expand" size={18} />
              Explore map
            </button>
            {toggle}
          </div>
        )}
      </div>
      <dialog
        ref={modal}
        aria-labelledby="map-title"
        onClose={(event) => {
          if (event.currentTarget.open) return;
          setSelected(undefined);
          expand(false);
          if (location.hash.startsWith("#map-"))
            history.replaceState(history.state, "", location.pathname + location.search);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="map-shell">
          <header className="map-header">
            <h2 id="map-title" tabIndex={-1}>
              Capability map
            </h2>
            <Search choose={inspect} />
            <ThemeToggle />
            {toggle}
            <button className="pause close-map" aria-label="Close map" onClick={close}>
              <Icon name="close" />
            </button>
          </header>
          {expanded && (
            <div className="explorer">
              <div className="map-view">
                <Graph
                  selected={selected}
                  expanded
                  choose={inspect}
                  paused={paused}
                  path={method && pathsToOptimization[method]}
                />
                <Legend />
                {selected === "graph-theory" && <SearchExample method={method} change={setMethod} />}
              </div>
              <div className="map-panel" ref={panel}>
                {selected ? (
                  <>
                    <button className="browse-nodes" onClick={() => inspect()}>
                      <Icon name="previous" size={16} />
                      All topics
                    </button>
                    <Details selected={selected} choose={inspect} close={close} />
                  </>
                ) : (
                  <Directory choose={inspect} />
                )}
              </div>
            </div>
          )}
        </div>
      </dialog>
    </div>
  );
}

// Preserve direct links to the supporting work even without JavaScript.
export function TopicIndex() {
  const mounted = useHydrated();
  return (
    <details className="topic-index">
      <summary>Browse the capability map by topic</summary>
      <div>
        {kinds.map((kind) => (
          <section key={kind}>
            <h3>{kind}</h3>
            {nodeIds
              .filter((id) => nodeInfo(id).kind === kind)
              .map((id) => (
                <a
                  key={id}
                  data-topic={id}
                  href={mounted ? "#map-" + id : topicLink(id)}
                  aria-haspopup={mounted ? "dialog" : undefined}
                >
                  {nodeInfo(id).label}
                </a>
              ))}
          </section>
        ))}
      </div>
    </details>
  );
}
