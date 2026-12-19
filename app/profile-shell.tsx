"use client";

import { useState } from "react";
import { Comparison } from "./comparison";
import { Icon } from "./icons";
import { audienceModes, proof, scope } from "@/content/site";
import { useHydrated } from "./use-hydrated";

export function Highlights() {
  const [scale, setScale] = useState(false);
  const mounted = useHydrated();
  return (
    <section className="metrics" id="highlights" aria-label="Career highlights">
      <div className="container highlight-row">
        {mounted && <div className="switcher" role="group" aria-label="Career highlights">
          <button type="button" aria-pressed={!scale} onClick={() => setScale(false)}>Impact</button>
          <button type="button" aria-pressed={scale} onClick={() => setScale(true)}>Scale</button>
        </div>}
        <div className="metric-sets" aria-live="polite">
          {[proof, scope].map((items, i) => (
            <div key={i} className="metric-list" role="group" aria-label={i ? "Scale" : "Impact"}
              hidden={mounted && (i === 1) !== scale}>
              {items.map(item => (
                <a key={item.id} href={item.href}>
                  <div><Icon name={item.id} size={26}/><strong>{item.value}</strong></div>
                  <span>{item.label}</span>
                  <small>{item.context}</small>
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Perspectives() {
  const [index, select] = useState(0);
  const mode = audienceModes[index];
  const interactive = useHydrated();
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
          {mode.comparison && <Comparison {...mode.comparison}/>}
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
