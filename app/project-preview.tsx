"use client";

import { Fragment, type ReactNode, useEffect, useRef, useState } from "react";
import { Icon } from "./icons";
import { useHydrated } from "./use-hydrated";
import "./project-preview.css";

type PreviewProps = {
  name: string;
  steps: readonly { label: string; icon: ReactNode }[];
  children: ReactNode;
};

// Each preview owns its clock. Leaving the viewport never clears a manual pause.
export function ProjectPreview({ name, steps, children }: PreviewProps) {
  const figure = useRef<HTMLElement>(null);
  const mounted = useHydrated();
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(figure.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={figure} className="project-preview" data-running={visible && !paused}>
      <div className="preview-scene">
        {children}
        {mounted && (
          <button type="button" aria-label={`${paused ? "Resume" : "Pause"} ${name} animation`}
            onClick={() => setPaused(!paused)}>
            <Icon name={paused ? "play" : "pause"} size={17} />
          </button>
        )}
      </div>
      <figcaption>
        {steps.map(({ label, icon }, i) => (
          <Fragment key={label}>
            {i > 0 && <Icon name="next" size={14} />}
            <span style={{ animationDelay: `${i * 2}s` }}>
              <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor">{icon}</svg>
              {label}
            </span>
          </Fragment>
        ))}
      </figcaption>
    </figure>
  );
}
