"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { connectionsFor, nodeInfo, topicLink, type NodeId } from "@/content/universe";
import {
  drawingInk,
  drawNetwork,
  edges,
  firstLabels,
  home,
  nodes,
  markerScale,
  placeLabels,
  project,
  type Camera,
} from "./network";
import { useHydrated } from "./use-hydrated";
import { FeedbackPreview } from "./node-feedback";
import { Icon } from "./icons";
import { DrawingGuides, NodeMark } from "./network-symbols";

type GraphProps = {
  paused: boolean;
  expanded?: boolean;
  selected?: NodeId;
  path?: NodeId[];
  choose: (id: NodeId) => void;
};

function useGraphCamera(paused: boolean, active?: NodeId, selected?: NodeId, path?: NodeId[]) {
  const wrap = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const state = useRef({
    paused,
    active,
    selected,
    path,
    update: () => {},
    changeZoom: (() => {}) as (delta: number) => void,
  });
  useEffect(() => {
    const view = state.current;
    view.paused = paused;
    view.active = active;
    view.selected = selected;
    view.path = path;
    view.update();
  }, [paused, active, selected, path]);

  useEffect(() => {
    const box = wrap.current!;
    const canvas = box.querySelector("canvas")!;
    const g = canvas.getContext("2d");
    const markers = Array.from(box.querySelectorAll<HTMLElement>(".vertex"));
    const labels = markers.map((el) => el.querySelector("span")!);
    const symbols = markers.map((el) => el.querySelector("i")!);
    const view = state.current;
    let ink = drawingInk(box);
    let camera = { ...home },
      width = 0,
      height = 0;
    let shown = false,
      refreshLabels = true,
      frame = 0,
      last = 0,
      time = 0;
    let drag: { x: number; y: number; camera: Camera } | undefined;
    let centered: NodeId | undefined;
    let idleYaw = 0,
      idlePitch = 0;

    function paint(now: number) {
      frame = 0;
      if (!shown || document.hidden || !width || !height) return;
      const moving = !view.paused && !drag;
      if (moving) {
        time += Math.min(0.05, (now - last) / 1000);
        if (!view.active && camera.zoom === 1) {
          idleYaw = 0.065 * Math.sin(time * 0.29);
          idlePitch = 0.035 * Math.sin(time * 0.41);
        }
      }
      last = now;
      const angle = { ...camera, yaw: camera.yaw + idleYaw, pitch: camera.pitch + idlePitch };
      if (view.selected !== centered) {
        centered = view.selected;
        if (camera.zoom > 1) {
          const target = nodes.find((n) => n.id === centered);
          const p = target && project(target.position, { ...angle, dx: 0, dy: 0 }, width, height);
          const range = (camera.zoom - 1) / 2;
          angle.dx = camera.dx = p ? Math.max(-range, Math.min(range, 0.5 - p.x / width)) : 0;
          angle.dy = camera.dy = p ? Math.max(-range, Math.min(range, 0.5 - p.y / height)) : 0;
        }
      }
      const points = nodes.map((n) => project(n.position, angle, width, height));
      if (refreshLabels) {
        placeLabels(labels, symbols, points, view.active, width, height, camera.zoom, view.path);
        refreshLabels = false;
      }
      markers.forEach((el, i) => {
        const { x, y, z } = points[i];
        el.style.transform = "translate3d(" + x.toFixed(2) + "px," + y.toFixed(2) + "px,0)";
        el.style.setProperty("--scale", markerScale(z, camera.zoom).toFixed(3));
      });
      if (g) drawNetwork(g, points, view.active, time, ink, angle, view.path);
      if (moving) frame = requestAnimationFrame(paint);
    }
    function update() {
      refreshLabels = true;
      cancelAnimationFrame(frame);
      if (shown && !document.hidden) frame = requestAnimationFrame(paint);
    }
    function resize() {
      width = box.clientWidth;
      height = box.clientHeight;
      const dpr = Math.min(2, devicePixelRatio);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      g?.setTransform(dpr, 0, 0, dpr, 0, 0);
      update();
    }
    function down(e: PointerEvent) {
      if (e.button !== 0 || !e.isPrimary || (e.target as Element).closest("a,button")) return;
      drag = { x: e.clientX, y: e.clientY, camera: { ...camera } };
      box.setPointerCapture(e.pointerId);
      box.classList.add("dragging");
    }
    function move(e: PointerEvent) {
      if (!drag || !e.isPrimary) return;
      const x = (e.clientX - drag.x) / width,
        y = (e.clientY - drag.y) / height;
      if (camera.zoom > 1) {
        const range = (camera.zoom - 1) / 2;
        camera.dx = Math.max(-range, Math.min(range, drag.camera.dx + x));
        camera.dy = Math.max(-range, Math.min(range, drag.camera.dy + y));
      } else {
        camera.yaw = drag.camera.yaw + x * Math.PI;
        camera.pitch = Math.max(-1.3, Math.min(1.3, drag.camera.pitch - y * Math.PI));
      }
      update();
    }
    function up() {
      drag = undefined;
      box.classList.remove("dragging");
      update();
    }
    view.changeZoom = (delta) => {
      const zoom = delta ? Math.max(1, Math.min(3, camera.zoom + delta)) : 1;
      if (!delta) {
        camera = { ...home };
        time = idleYaw = idlePitch = 0;
      } else {
        camera.zoom = zoom;
        const range = (zoom - 1) / 2;
        camera.dx = Math.max(-range, Math.min(range, camera.dx));
        camera.dy = Math.max(-range, Math.min(range, camera.dy));
      }
      centered = undefined;
      setZoom(zoom);
      update();
    };
    view.update = update;
    const visibility = new IntersectionObserver(([entry]) => {
      shown = entry.isIntersecting;
      update();
    });
    const theme = new MutationObserver(() => {
      ink = drawingInk(box);
      update();
    });
    theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    const size = new ResizeObserver(resize);
    size.observe(box);
    visibility.observe(box);
    resize();
    document.fonts.addEventListener("loadingdone", update);
    document.addEventListener("visibilitychange", update);
    box.addEventListener("pointerdown", down);
    box.addEventListener("pointermove", move);
    box.addEventListener("lostpointercapture", up);
    return () => {
      theme.disconnect();
      visibility.disconnect();
      size.disconnect();
      document.fonts.removeEventListener("loadingdone", update);
      document.removeEventListener("visibilitychange", update);
      box.removeEventListener("pointerdown", down);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("lostpointercapture", up);
      cancelAnimationFrame(frame);
    };
  }, []);
  return { wrap, zoom, changeZoom: (n: number) => state.current.changeZoom(n) };
}

export function Graph({ paused, expanded, selected, path, choose }: GraphProps) {
  const hydrated = useHydrated();
  const tipId = useId();
  const [hover, setHover] = useState<{ id: NodeId; left: boolean; top: boolean }>();
  const active = hover?.id ?? selected;
  const route = hover ? undefined : path;
  const { wrap, zoom, changeZoom } = useGraphCamera(paused || !!hover, active, selected, route);
  const linked = new Set<NodeId>(route);
  if (active && !route)
    for (const { outcome, skill, idea } of connectionsFor(active)) {
      linked.add(skill);
      linked.add(idea);
      linked.add(outcome.id);
    }
  function preview(el: HTMLElement, id: NodeId) {
    const rect = el.getBoundingClientRect(),
      box = wrap.current!.getBoundingClientRect();
    setHover({
      id,
      left: rect.x + rect.width / 2 > box.x + box.width / 2,
      top: rect.y + rect.height / 2 > box.y + box.height / 2,
    });
  }
  const current = hover?.id ?? selected ?? "graph-theory";
  return (
    <>
      <div
        ref={wrap}
        className={"graph" + (hydrated ? " is-ready" : "")}
        role="group"
        aria-label="3D capability network. Use arrow keys to browse nodes."
      >
        <DrawingGuides />
        <canvas aria-hidden="true" />
        {!hydrated && (
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {edges.map(({ from, to, style }) => {
              const ends = {
                x1: nodes[from].position[0],
                y1: nodes[from].position[1],
                x2: nodes[to].position[0],
                y2: nodes[to].position[1],
                vectorEffect: "non-scaling-stroke",
              };
              return (
                <g key={from + "-" + to} opacity={style === "dashed" ? ".4" : ".75"}>
                  <line
                    {...ends}
                    data-from={nodes[from].id}
                    data-to={nodes[to].id}
                    data-edge={style}
                    stroke="var(--ink)"
                    strokeWidth={style === "double" ? 3 : 1}
                    strokeDasharray={style === "dashed" ? "4 5" : undefined}
                  />
                  {style === "double" && <line {...ends} stroke="var(--bg)" strokeWidth="1.3" />}
                </g>
              );
            })}
          </svg>
        )}
        {nodes.map(({ id, label, position, kind }, i) => (
          <a
            key={id}
            data-node={id}
            data-type={kind}
            className="vertex"
            href={topicLink(id)}
            role={hydrated ? "button" : undefined}
            tabIndex={hydrated && current !== id ? -1 : 0}
            aria-label={label + ", " + kind}
            aria-describedby={hover?.id === id ? tipId : undefined}
            aria-current={selected === id || undefined}
            aria-haspopup={hydrated && !expanded ? "dialog" : undefined}
            data-dim={(active && !linked.has(id)) || undefined}
            data-featured={firstLabels.has(id) || undefined}
            style={{ "--u": position[0] + "%", "--v": position[1] + "%" } as CSSProperties}
            onPointerMove={(e) => {
              if (e.pointerType === "mouse" && hover?.id !== id) preview(e.currentTarget, id);
            }}
            onPointerLeave={() => setHover(undefined)}
            onFocus={(e) => {
              if (e.currentTarget.matches(":focus-visible")) preview(e.currentTarget, id);
            }}
            onBlur={() => setHover(undefined)}
            onClick={(e) => {
              if (e.ctrlKey || e.metaKey || e.shiftKey) return;
              e.preventDefault();
              setHover(undefined);
              choose(id);
            }}
            onKeyDown={(e) => {
              if (e.key === " ") {
                e.preventDefault();
                setHover(undefined);
                choose(id);
              }
              if (e.key === "Escape" && hover) {
                e.preventDefault();
                setHover(undefined);
              }
              if (["ArrowUp", "ArrowLeft", "ArrowDown", "ArrowRight"].includes(e.key)) {
                e.preventDefault();
                if (zoom !== 1) changeZoom(0);
                const step = e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 1;
                const next = (i + step + nodes.length) % nodes.length;
                wrap.current!.querySelectorAll<HTMLElement>(".vertex")[next].focus({ preventScroll: true });
              }
            }}
          >
            <i aria-hidden="true">
              <NodeMark kind={kind} />
            </i>
            <span>{label}</span>
          </a>
        ))}
        {hover && (
          <div
            id={tipId}
            role="tooltip"
            className="node-preview"
            data-left={hover.left}
            data-top={hover.top}
            key={hover.id}
          >
            <strong data-kind={nodeInfo(hover.id).kind}>{nodeInfo(hover.id).label}</strong>
            <p>{nodeInfo(hover.id).detail}</p>
            <FeedbackPreview topic={hover.id} />
          </div>
        )}
      </div>
      {expanded && (
        <div className="graph-navigation">
          <span>{zoom === 1 ? "Drag to rotate" : "Drag to pan"}</span>
          <button aria-label="Zoom out" disabled={zoom === 1} onClick={() => changeZoom(-0.5)}>
            −
          </button>
          <button aria-label="Zoom in" disabled={zoom === 3} onClick={() => changeZoom(0.5)}>
            +
          </button>
          <button aria-label="Reset view" onClick={() => changeZoom(0)}>
            <Icon name="reset" size={18} />
          </button>
        </div>
      )}
    </>
  );
}
