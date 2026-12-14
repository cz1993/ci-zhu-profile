"use client";

import { useEffect, useState, type ReactNode } from "react";
import { audienceModes } from "@/content/site";

function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

export function Perspectives() {
  const [index, select] = useState(0);
  const mode = audienceModes[index];
  const interactive = useMounted();
  return (
    <div className="perspectives">
      {interactive && <div className="switcher" role="group" aria-label="Profile perspective">
        {audienceModes.map(({ label }, i) => (
          <button type="button" key={label} aria-pressed={i === index} onClick={() => select(i)}>{label}</button>
        ))}
      </div>}
      <div aria-live="polite">
        <article key={mode.label}>
          <h3>{mode.headline}</h3>
          <p>{mode.description}</p>
          {mode.team && (
            <ul className="team" aria-label="Enercare team composition">
              {mode.team.map(group => (
                <li key={group.role}>
                  <span aria-hidden="true">{Array.from({ length: group.count }, (_, i) => <i key={i}/>)}</span>
                  <strong>{group.count}</strong> {group.role}
                </li>
              ))}
            </ul>
          )}
          <a className="text-link" href={mode.href} onClick={() => {
            if (mode.href.startsWith("#")) {
              document.getElementById(mode.href.slice(1))?.setAttribute("open", "");
            }
          }}>{mode.link}</a>
        </article>
      </div>
    </div>
  );
}

export function WorkGallery({ children }: { children: ReactNode }) {
  const [filter, setFilter] = useState("All");
  const interactive = useMounted();
  return (
    <section className="section container" id="work">
      <div className="section-heading">
        <h2>Selected work</h2>
        {interactive && <div className="switcher" role="group" aria-label="Filter case studies">
          {["All", "Enercare", "LG Electronics"].map(label => (
            <button type="button" key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}</button>
          ))}
        </div>}
      </div>
      <div className="case-grid" data-filter={filter}>{children}</div>
    </section>
  );
}
