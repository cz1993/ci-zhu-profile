"use client";

import { useEffect, useRef, useState } from "react";
import credentials from "@/profile/credentials.json";
import { connections, evidence, foundations, paths, workAreas } from "@/content/connections";
import { nodes, edges, project } from "./network";
import { createScene } from "./particles";
import { useHydrated } from "./use-hydrated";
import { Icon } from "./icons";

function Graph({ selected, choose, paused, onReady }: {
  selected?: string;
  choose: (id: string) => void;
  paused: boolean;
  onReady: (ready: boolean) => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const interactive = useHydrated();
  const [hovered, hover] = useState("");
  const active = selected || hovered;
  const focus = active ? connections(active).map(path => path.id) : [];
  const lit = new Set(edges.flatMap(edge => focus.includes(edge.path) ? [edge.from.id, edge.to.id] : []));
  const state = useRef({ paused, focus, redraw: () => {} });

  useEffect(() => {
    const view = state.current;
    view.paused = paused;
    view.focus = active ? connections(active).map(path => path.id) : [];
    view.redraw();
  }, [paused, active]);

  useEffect(() => {
    const element = canvas.current!;
    const box = element.parentElement!;
    const labels = box.querySelectorAll<HTMLElement>(".node");
    const view = state.current;
    let scene = createScene(element);
    let visible = false, frame = 0, previous = 0, time = 0;
    let yaw = 0, pitch = 0, targetX = 0, targetY = 0;

    function draw(now: number) {
      frame = 0;
      if (!scene || !visible || document.hidden) return;
      const dt = Math.min((now - previous) / 1000, .05);
      previous = now;
      if (!view.paused) {
        time += dt;
        yaw += (targetX + .045 * Math.sin(time * .49) - yaw) * dt * 4;
        pitch += (targetY + .033 * Math.sin(time * .64) - pitch) * dt * 4;
      }
      const points: Record<string, number[]> = {};
      nodes.forEach((n, i) => {
        const p = project(n, yaw, pitch);
        points[n.id] = p;
        const style = labels[i].style;
        style.left = (p[0] * 100).toFixed(3) + "%";
        style.top = (p[1] * 100).toFixed(3) + "%";
        style.setProperty("--depth", p[2].toFixed(3));
      });
      scene.draw(time, points, view.focus);
      if (!view.paused) frame = requestAnimationFrame(draw);
    }
    function refresh() {
      cancelAnimationFrame(frame);
      if (scene && visible && !document.hidden) frame = requestAnimationFrame(draw);
    }
    function resize() {
      scene?.resize();
      refresh();
    }
    function lost(event: Event) {
      event.preventDefault();
      cancelAnimationFrame(frame);
      scene = null;
      setReady(false);
      onReady(false);
      nodes.forEach((n,i) => {
        labels[i].style.left = n.x * 100 + "%";
        labels[i].style.top = n.y * 100 + "%";
      });
    }
    function restore() {
      scene = createScene(element);
      resize();
      setReady(!!scene);
      onReady(!!scene);
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse" || view.paused) return;
      const rect = box.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - .5) * .39;
      targetY = ((event.clientY - rect.top) / rect.height - .5) * .22;
    }
    function reset() { targetX = targetY = 0; }
    view.redraw = refresh;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    const sizing = new ResizeObserver(resize);
    observer.observe(box);
    sizing.observe(box);
    resize();
    setReady(!!scene);
    onReady(!!scene);
    document.addEventListener("visibilitychange", refresh);
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerleave", reset);
    element.addEventListener("webglcontextlost", lost);
    element.addEventListener("webglcontextrestored", restore);
    return () => {
      view.redraw = () => {};
      document.removeEventListener("visibilitychange", refresh);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerleave", reset);
      element.removeEventListener("webglcontextlost", lost);
      element.removeEventListener("webglcontextrestored", restore);
      sizing.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
      scene?.dispose();
    };
  }, [onReady]);

  return (
    <div className={`graph${ready ? " is-ready" : ""}`} role="group" aria-label="Foundations, skills and work">
      <canvas ref={canvas} aria-hidden="true" />
      <svg className="wires" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden="true">
        {edges.map(({from, to, color, path}) => {
          const x = (from.x + to.x) * 50;
          return <path key={from.id + to.id} stroke={color} vectorEffect="non-scaling-stroke"
            opacity={!active || focus.includes(path) ? .76 : .12}
            d={`M${from.x*100},${from.y*100} C${x},${from.y*100} ${x},${to.y*100} ${to.x*100},${to.y*100}`} />;
        })}
      </svg>
      {nodes.map(n => {
        const area = workAreas.find(item => item.id === connections(n.id)[0].area);
        const color = n.id === "credentials" ? "#dce7ff" : n.id === "smith" ? "#b7a1ff" : area!.color;
        return (
          <a key={n.id} href={n.href} className="node" data-node={n.id}
            style={{ left: n.x * 100 + "%", top: n.y * 100 + "%", "--tone": color } as React.CSSProperties}
            data-muted={active && !lit.has(n.id) ? true : undefined} aria-current={n.id === selected || undefined}
            role={interactive ? "button" : undefined} aria-haspopup={interactive && !selected ? "dialog" : undefined}
            onKeyDown={event => { if (event.key === " ") { event.preventDefault(); choose(n.id); } }}
            onMouseEnter={() => hover(n.id)} onMouseLeave={() => hover("")}
            onFocus={() => hover(n.id)} onBlur={() => hover("")}
            onClick={event => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              choose(n.id);
            }}>
            <i aria-hidden="true"/><span>{n.label}</span>
          </a>
        );
      })}
    </div>
  );
}

function Evidence({ selected, choose, close }: {
  selected: string;
  choose: (id: string) => void;
  close: () => void;
}) {
  const available = connections(selected);
  const origin = foundations.find(item => item.id === selected);
  const group = workAreas.find(item => item.id === selected);
  if (selected === "credentials") {
    return (
      <>
        <h3>Professional certificates</h3>
        <p>Select a skill to see how I use it.</p>
        <div className="credential-choices">
          {credentials.map(item => (
            <div key={item.id}>
              <a href={`#${item.id}`} onClick={close}>{item.short}</a>
              <div>{paths.filter(path => path.credentials.includes(item.id)).map(path =>
                <button type="button" key={path.id} onClick={() => choose(path.id)}>{path.label}</button>)}</div>
            </div>
          ))}
        </div>
        <a className="text-link" href="#credentials" onClick={close}>View all certificates</a>
      </>
    );
  }
  if (origin || group) {
    return (
      <>
        <p className="eyebrow">{origin ? "Foundation" : "Selected work"}</p>
        <h3>{origin?.title ?? group?.title}</h3>
        <p>{origin?.detail ?? group?.summary}</p>
        <div className="choices">
          {available.map(path => (
            <button type="button" key={path.id} onClick={() => choose(path.id)}>
              <span>{path.label}</span>{path.need}
            </button>
          ))}
        </div>
        <a className="text-link" href={origin?.href ?? "#" + selected} onClick={close}>
          {origin ? "View qualifications" : "View this area"}
        </a>
      </>
    );
  }
  const path = available[0];
  const { study, credentials: relatedCredentials, project } = evidence(path);
  return (
    <>
      <p className="eyebrow">{path.label}</p>
      <h3>{path.need}</h3>
      <p>{path.example}</p>
      <p className="impact">{path.result}</p>
      <a className="text-link" href={`/work/${study.id}`}>Read the case study</a>
      {project && <a className="text-link" href={`#${project.id}`} onClick={close}>
        {project.id === "vcrs" ? "VCRS" : project.name} · {project.status}
      </a>}
      <div className="qualifications">
        <h4>Related qualifications</h4>
        {foundations.filter(f => f.id !== "credentials" && path.foundation.includes(f.id)).map(item =>
          <a href={item.href} key={item.id} onClick={close}>{item.label} · {item.title}</a>)}
        {relatedCredentials.map(item => <a href={`#${item.id}`} key={item.id} onClick={close}>{item.short}</a>)}
      </div>
    </>
  );
}

export function CapabilityMap() {
  const modal = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [selected, select] = useState("");
  const mounted = useHydrated();
  const [paused, pause] = useState(true);
  const [ready, setReady] = useState(false);
  const [expandedReady, setExpandedReady] = useState(false);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => pause(motion.matches);
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  function choose(id: string) {
    select(id);
    if (!modal.current?.open) {
      modal.current?.showModal();
      modal.current?.scrollTo(0,0);
    }
    panel.current?.scrollTo(0,0);
    if (panel.current && panel.current.getBoundingClientRect().top < 60) {
      panel.current.scrollIntoView({ block: "start" });
    }
  }
  const toggle = (
    <button type="button" className="pause" aria-label={paused ? "Play animation" : "Pause animation"} onClick={() => pause(!paused)}>
      <Icon name={paused ? "play" : "pause"} size={16}/>
    </button>
  );
  return (
    <div className="map" aria-label="Capability map" role="region">
      <Graph choose={choose} paused={paused || !!selected} onReady={setReady}/>
      {mounted && <div className="map-controls">
        <button type="button" className="expand-map" aria-haspopup="dialog" onClick={() => choose("fabric")}>
          <Icon name="expand" size={17}/>Explore the map
        </button>
        {ready && toggle}
      </div>}
      <dialog ref={modal} aria-labelledby="map-title" onClose={event => { if (!event.currentTarget.open) select(""); }}
        onClick={event => { if (event.target === event.currentTarget) modal.current?.close(); }}>
        <div className="map-shell">
          <header>
            <h2 id="map-title">Capability map</h2>
            {expandedReady && toggle}
            <button type="button" className="pause" aria-label="Close map" onClick={() => modal.current?.close()}><Icon name="close"/></button>
          </header>
          {selected && <div className="explorer">
            <div className="map-view">
              <div className="map-legend"><span>Foundations</span><span>Skills</span><span>Work</span></div>
              <Graph selected={selected} choose={choose} paused={paused} onReady={setExpandedReady}/>
            </div>
            <div className="map-panel" ref={panel}>
              <select aria-label="Explore a business need" value="" onChange={event => choose(event.target.value)}>
                <option disabled value="">Choose another path</option>
                <optgroup label="Business needs">
                  {paths.map(path => <option key={path.id} value={path.id}>{path.need}</option>)}
                </optgroup>
                <optgroup label="Foundations and work">
                  {[...foundations, ...workAreas].map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
                </optgroup>
              </select>
              <div aria-live="polite" aria-atomic="true">
                <Evidence selected={selected} choose={choose} close={() => modal.current?.close()}/>
              </div>
            </div>
          </div>}
        </div>
      </dialog>
    </div>
  );
}
