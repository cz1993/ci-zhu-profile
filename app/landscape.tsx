"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";
import { createScene } from "./particles";

const shapes = ["terrain", "sphere", "helix"] as const;

export function Landscape() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [mode, setMode] = useState(0);
  const controls = useRef({ paused, mode, refresh: () => {} });

  useEffect(() => {
    const state = controls.current;
    state.paused = paused;
    state.mode = mode;
    state.refresh();
  }, [mode, paused]);

  useEffect(() => {
    const node = canvas.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const state = controls.current;
    const updateMotion = () => {
      state.paused = motion.matches;
      setPaused(motion.matches);
    };
    updateMotion();
    let scene = createScene(node);
    let weights = [1, 0, 0];
    let start = weights;
    let active = 0;
    let seconds = 0;
    let progress = 1;
    let previous = 0;
    let frame = 0;
    let visible = true;
    let x = 0, y = 0, targetX = 0, targetY = 0;
    let influence = 0, hovering = false;

    function draw(now: number) {
      frame = 0;
      if (!visible || document.hidden || !scene) return;
      const dt = Math.min(.05, (now - previous) / 1000);
      previous = now;
      if (active !== state.mode) {
        active = state.mode;
        start = weights;
        progress = 0;
      }
      if (state.paused) progress = 1;
      else {
        seconds += dt;
        progress = Math.min(1, progress + dt / 1.15);
        x += (targetX - x) * dt * 9;
        y += (targetY - y) * dt * 9;
        influence += ((hovering ? 1 : 0) - influence) * dt * 7;
      }
      const blend = progress * progress * (3 - 2 * progress);
      weights = start.map((v, i) => v + ((i === active ? 1 : 0) - v) * blend);
      scene.draw(seconds, weights, x, y, influence);
      if (!state.paused) frame = requestAnimationFrame(draw);
    }
    function refresh() {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden && scene) frame = requestAnimationFrame(draw);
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
    }
    function restore() {
      scene = createScene(node);
      resize();
      setReady(!!scene);
    }
    function move(event: PointerEvent) {
      if (state.paused || event.pointerType !== "mouse") return;
      hovering = true;
      const bounds = node.getBoundingClientRect();
      targetX = (event.clientX - bounds.left) / bounds.width * 2 - 1;
      targetY = (event.clientY - bounds.top) / bounds.height * 2 - 1;
    }
    function reset() { hovering = false; targetX = targetY = 0; }
    state.refresh = refresh;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    observer.observe(node);
    const sizing = new ResizeObserver(resize);
    sizing.observe(node);
    resize();
    setReady(!!scene);
    motion.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", refresh);
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", reset);
    node.addEventListener("webglcontextlost", lost);
    node.addEventListener("webglcontextrestored", restore);
    return () => {
      state.refresh = () => {};
      motion.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", refresh);
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", reset);
      node.removeEventListener("webglcontextlost", lost);
      node.removeEventListener("webglcontextrestored", restore);
      sizing.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
      scene?.dispose();
    };
  }, []);

  return (
    <div className={`scene ${ready ? "is-ready" : ""}`}>
      <canvas aria-hidden="true" ref={canvas} />
      {ready && <div className="scene-controls">
        <div className="switcher" role="group" aria-label="Particle shape">
          {shapes.map((shape, i) => (
            <button type="button" key={shape} onClick={() => setMode(i)} aria-pressed={mode === i}>
              <Icon name={shape} size={18}/>{shape[0].toUpperCase() + shape.slice(1)}
            </button>
          ))}
        </div>
        <button type="button" className="pause" aria-label={paused ? "Play animation" : "Pause animation"} onClick={() => setPaused(!paused)}>
          <Icon name={paused ? "play" : "pause"} size={16}/>
        </button>
      </div>}
    </div>
  );
}
