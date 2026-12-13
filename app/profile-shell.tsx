"use client";

import { useEffect, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";
import Link from "next/link";
import {
  leadership,
  projects,
  navigation,
  footer,
  academicThroughline,
  aiEngineering,
  aiPrinciples,
  audienceModes,
  caseStudies,
  currentQuests,
  education,
  experience,
  notes,
  profile,
  proof,
  skillGroups,
} from "@/content/site";

import { caseDetails } from "@/content/case-details";

type Audience = keyof typeof audienceModes;

const tickerItems = ["Data platforms", "Business analytics", "Change leadership", "Applied AI", "Microsoft Fabric", "Knowledge systems"];

function navigateTabs(event: KeyboardEvent<HTMLButtonElement>) {
  const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"];
  if (!keys.includes(event.key)) return;
  event.preventDefault();
  const tabs = Array.from(event.currentTarget.parentElement!.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const current = tabs.indexOf(event.currentTarget);
  const next = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 :
    (current + (["ArrowRight", "ArrowDown"].includes(event.key) ? 1 : -1) + tabs.length) % tabs.length;
  tabs[next].focus();
  tabs[next].click();
}

function trackPointer(event: ReactPointerEvent<HTMLElement>) {
  const bounds = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  event.currentTarget.style.setProperty("--pointer-x", x.toFixed(3));
  event.currentTarget.style.setProperty("--pointer-y", y.toFixed(3));
  event.currentTarget.style.setProperty("--shift-x", `${(x * 12).toFixed(2)}px`);
  event.currentTarget.style.setProperty("--shift-y", `${(y * 12).toFixed(2)}px`);
  event.currentTarget.style.setProperty("--shift-x-inverse", `${(x * -8).toFixed(2)}px`);
  event.currentTarget.style.setProperty("--shift-y-inverse", `${(y * -8).toFixed(2)}px`);
  event.currentTarget.style.setProperty("--tilt-x", `${(y * -4).toFixed(2)}deg`);
  event.currentTarget.style.setProperty("--tilt-y", `${(x * 6).toFixed(2)}deg`);
}

function resetPointer(event: ReactPointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty("--pointer-x", "0");
  event.currentTarget.style.setProperty("--pointer-y", "0");
  event.currentTarget.style.setProperty("--shift-x", "0px");
  event.currentTarget.style.setProperty("--shift-y", "0px");
  event.currentTarget.style.setProperty("--shift-x-inverse", "0px");
  event.currentTarget.style.setProperty("--shift-y-inverse", "0px");
  event.currentTarget.style.setProperty("--tilt-x", "0deg");
  event.currentTarget.style.setProperty("--tilt-y", "0deg");
}

export function ProfileShell() {
  const [audience, setAudience] = useState<Audience>("recruiter");
  const [activeCase, setActiveCase] = useState(caseStudies[0].id);
  const [menuOpen, setMenuOpen] = useState(false);
  const mode = audienceModes[audience];
  const selectedCase = caseStudies.find((item) => item.id === activeCase) ?? caseStudies[0];

  useEffect(() => {
    document.documentElement.dataset.audience = audience;
  }, [audience]);

  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealNodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    let observer: IntersectionObserver | undefined;

    if (reducedMotion) {
      revealNodes.forEach((node) => node.classList.add("is-visible"));
    } else {
      observer = new IntersectionObserver(
        (entries) => entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer?.unobserve(entry.target);
          }
        }),
        { threshold: 0.12, rootMargin: "0px 0px -8%" },
      );
      revealNodes.forEach((node) => observer?.observe(node));
    }

    const updateScrollProgress = () => {
      const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
      root.style.setProperty("--scroll-progress", scrollRange > 0 ? String(window.scrollY / scrollRange) : "0");
    };
    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", updateScrollProgress);
    };
  }, []);

  return (
    <main className="site-shell">
      <div className="noise" aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true"><span /></div>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Ci Zhu, back to top">
          <span className="brand-mark">CZ</span>
          <span className="brand-copy"><strong>Ci Zhu</strong><small>{profile.role}</small></span>
        </a>
        <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "Close" : "Menu"}
        </button>
        <nav id="primary-navigation" className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Primary navigation">
          {navigation.map((item) => <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</Link>)}
          <a className="nav-connect" href={profile.links.linkedin} target="_blank" rel="noreferrer">Connect ↗</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid">
          <div className="hero-copy" data-reveal>
            <p className="kicker"><span className="live-dot" /> Based in {profile.location}</p>
            <div className="display-wrap">
              <span className="display-index">00</span>
              <h1><span className="hero-identity">{profile.name} / {profile.role}</span>{profile.headline}{" "}<em>{profile.headlineAccent}</em></h1>
            </div>
            <p className="hero-lede">{profile.intro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">{profile.primaryCta.label} <span>↘</span></a>
              <a className="button button-ghost" href={profile.secondaryCta.href} target="_blank" rel="noreferrer">{profile.secondaryCta.label} ↗</a>
            </div>
          </div>

          <div className="hero-visual" data-reveal>
            <figure className="portrait-panel">
              <img src="/ci-zhu-portrait.jpeg" alt={profile.portraitAlt} />
              <figcaption><span>Profile / 01</span><strong>Ci Zhu</strong><small>Data platforms + applied AI</small></figcaption>
            </figure>

            <aside className="mode-console" aria-label="Choose how to view Ci Zhu's profile">
              <div className="console-header"><span>SELECT SIGNAL</span><span>VIEW / 03</span></div>
              <div className="mode-tabs" role="tablist" aria-label="Audience mode">
                {(Object.keys(audienceModes) as Audience[]).map((key) => (
                  <button
                    key={key}
                    className={audience === key ? "active" : ""}
                    onClick={() => setAudience(key)}
                    role="tab"
                    id={`mode-${key}`} aria-controls="audience-panel" tabIndex={audience === key ? 0 : -1} onKeyDown={navigateTabs}
                    aria-selected={audience === key}
                  >
                    {audienceModes[key].label}
                  </button>
                ))}
              </div>
              <div className="mode-screen" role="tabpanel" id="audience-panel" aria-labelledby={`mode-${audience}`}>
                <p className="screen-label">{mode.eyebrow}</p>
                <h2>{mode.headline}</h2>
                <p>{mode.description}</p>
                <span className="scanline" aria-hidden="true" />
              </div>
              <div className="console-footer"><span>PROFILE: {mode.label.toUpperCase()}</span><span>READY ●</span></div>
            </aside>
          </div>
        </div>

        <div className="proof-strip" aria-label="Career highlights" data-reveal>
          {proof.map((item, index) => (
            <div className="proof-item" key={item.id}>
              <span className="proof-number">0{index + 1}</span>
              <strong>{item.value}</strong>
              <small>{item.label}</small><p className="proof-context">{item.context}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <div className="ticker-sequence" key={copy}>
              {tickerItems.map((item) => <span key={`${copy}-${item}`}>{item}</span>)}
            </div>
          ))}
        </div>
      </div>

      <section className="section work-section" id="work">
        <div className="section-heading" data-reveal>
          <div><span className="section-index">01 / SELECTED OPERATIONS</span><h2>Outcomes over theatre.</h2></div>
          <p>Platforms modernized. Data connected. Decisions improved.</p>
        </div>

        <div className="case-console" data-reveal>
          <div className="case-list" role="tablist" aria-label="Selected case studies">
            {caseStudies.map((item) => (
              <button
                key={item.id}
                className={activeCase === item.id ? "active" : ""}
                onClick={() => setActiveCase(item.id)}
                role="tab"
                id={`case-${item.id}`} aria-controls="case-panel" tabIndex={activeCase === item.id ? 0 : -1} onKeyDown={navigateTabs}
                aria-selected={activeCase === item.id}
              >
                <span>{item.index}</span><strong>{item.title}</strong><i>↗</i>
              </button>
            ))}
          </div>
          <article className="case-detail" role="tabpanel" id="case-panel" aria-labelledby={`case-${selectedCase.id}`} tabIndex={0} key={selectedCase.id}>
            <div className="case-meta"><span>{selectedCase.tag}</span><span>CASE / {selectedCase.index}</span></div>
            <p className="eyebrow">{selectedCase.organization} · {selectedCase.status}</p>
            <h3>{selectedCase.title}</h3>
            <p className="case-summary">{selectedCase.summary}</p>
            <div className="outcome-card"><small>OUTCOME / SCOPE</small><p>{selectedCase.outcome}</p></div>
            <div className="tag-list">{selectedCase.stack.map((item) => <span key={item}>{item}</span>)}</div>
            <details className="copy-disclosure"><summary>Read the full case</summary>
              {caseDetails[selectedCase.id].map((section) => <section key={section.heading}><h4>{section.heading}</h4>{section.paragraphs.map((p) => <p key={p}>{p}</p>)}</section>)}
            </details>
          </article>
        </div>

      </section>

      <section className="section experience-section" id="experience">
        <div className="section-heading light" data-reveal>
          <div><span className="section-index">02 / EXPERIENCE LOG</span><h2>From query to strategy.</h2></div>
          <p>Engineering foundations. Enterprise responsibility.</p>
        </div>
        <div className="experience-layout">
          <div className="timeline">
            {experience.map((item, index) => (
              <article className="timeline-item" key={item.company} data-reveal>
                <span className="timeline-dot">{index + 1}</span>
                <div className="timeline-years">{item.years}</div>
                <div className="timeline-copy"><h3>{item.company}</h3><h4>{item.role}</h4><p>{item.detail}</p>
                  {item.roles.map((role) => <section className="career-role" key={role.title}><p className="eyebrow">{role.years}</p><h5>{role.title}</h5><p>{role.summary}</p></section>)}
                  <details className="copy-disclosure"><summary>Responsibilities and scope</summary>
                    {item.teamComposition && <p>{item.teamComposition}</p>}
                    {item.paragraphs.map((p) => <p key={p}>{p}</p>)}
                  </details>
                  {item.recognition.length > 0 && <p>Recognition: {item.recognition.join(" · ")}</p>}
                </div>
              </article>
            ))}
          </div>
          <aside className="skill-deck" data-reveal onPointerMove={trackPointer} onPointerLeave={resetPointer}>
            <div className="deck-title"><span>CAPABILITY DECK</span><span>{skillGroups.length} GROUPS</span></div>
            {skillGroups.map((group, index) => (
              <div className="skill-group" key={group.title}>
                <h3><span>0{index + 1}</span>{group.title}</h3>
                <p>{group.description}</p>
                <div>{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </div>
            ))}
            <div className="skill-deck-footer"><small>ENGINEERING + LEADERSHIP</small><p>Strategy with technical depth.</p></div>
          </aside>
        </div>
      </section>

      <section className="section leadership-section" id="leadership">
        <div className="section-heading" data-reveal><div><span className="section-index">PEOPLE & CHANGE</span><h2>{leadership.title}</h2></div><p>{leadership.intro}</p></div>
        <div className="leadership-grid" data-reveal>{leadership.principles.map((principle) => <article className="leadership-card" key={principle.title}><h3>{principle.title}</h3><p>{principle.body}</p></article>)}</div>
      </section>

      <section className="section ai-section" id="ai-engineering">
        <div className="section-heading" data-reveal>
          <div><span className="section-index">03 / AI ENGINEERING</span><h2>Engineer the agent,<br />not the demo.</h2></div>
          <p>Useful applications. Reusable expertise. Inspectable results.</p>
        </div>
        <div className="ai-layout">
          <div className="ai-grid">
            {aiEngineering.map((capability) => (
              <article className="ai-card motion-card" key={capability.index} data-reveal onPointerMove={trackPointer} onPointerLeave={resetPointer}>
                <div className="ai-card-top"><span>{capability.index}</span><span>CAPABILITY</span></div>
                <h3>{capability.title}</h3>
                <p className="ai-summary">{capability.summary}</p>
                <p className="ai-detail">{capability.detail}</p>
                <div className="ai-tags">{capability.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </article>
            ))}
          </div>
          <aside className="ai-principles" data-reveal>
            <div className="principles-head"><span>DESIGN DOCTRINE</span><span>03 RULES</span></div>
            <strong>Good AI leaves an evidence trail.</strong>
            <ol>{aiPrinciples.map((principle, index) => <li key={principle}><span>0{index + 1}</span>{principle}</li>)}</ol>
          </aside>
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-heading" data-reveal><div><span className="section-index">PUBLIC PROJECTS</span><h2>Engineering in the open.</h2></div><p>Knowledge. KPI governance. Better engineering workflows.</p></div>
        {projects.map((project) => <article className="public-project" id={project.id} key={project.id} data-reveal>
          <div><span className="eyebrow">{project.type}</span><h3>{project.name}</h3><span className="status-pill">{project.status}</span><p className="project-status">{project.statusDetail}</p></div>
          <div><h4>{project.title}</h4><p>{project.summary}</p><p className="project-boundary">{project.boundary}</p>
            <div className="project-actions">{project.links.map((link) => <a className="text-link" key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>)}</div>
            <details className="copy-disclosure"><summary>Problem, contribution, and approach</summary><h5>The problem</h5><p>{project.problem}</p><h5>My contribution</h5><p>{project.contribution}</p><ul>{project.approach.map((p) => <li key={p}>{p}</li>)}</ul><p>{project.reflection}</p><div className="tag-list">{project.technology.map((tag) => <span key={tag}>{tag}</span>)}</div></details>
          </div>
        </article>)}
      </section>

      <section className="section education-section" id="education">
        <div className="section-heading light" data-reveal>
          <div><span className="section-index">04 / EDUCATION</span><h2>Theory with<br />operating range.</h2></div>
          <p>Mathematics, intelligence, and business judgment.</p>
        </div>
        <div className="academic-throughline" data-reveal>
          <span>THE THROUGHLINE</span><h3>{academicThroughline.title}</h3><p>{academicThroughline.detail}</p>
        </div>
        <div className="education-grid">
          {education.map((item, index) => (
            <article className={`education-card education-card-${item.id} motion-card`} key={item.id} data-reveal onPointerMove={trackPointer} onPointerLeave={resetPointer}>
              <div className="education-card-top"><span>ACADEMIC RECORD / 0{index + 1}</span><span>{item.years}</span></div>
              <div className="education-brand"><img src={item.logo} alt={item.logoAlt} /></div>
              <h3>{item.school}</h3><h4>{item.degree}</h4><p className="education-program">{item.program}</p>
              <p className="education-statement">{item.statement}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section now-section" id="now">
        <div className="section-heading" data-reveal>
          <div><span className="section-index">05 / CURRENT WORK</span><h2>In progress.</h2></div>
          <p>Current project states, at a glance.</p>
        </div>
        <div className="quest-grid">
          {currentQuests.map((quest, index) => (
            <article className="quest-card motion-card" key={quest.title} data-reveal onPointerMove={trackPointer} onPointerLeave={resetPointer}>
              <div className="quest-top"><span>Q—00{index + 1}</span><span className="quest-state">{quest.state}</span></div>
              <h3>{quest.title}</h3><p>{quest.detail}</p>
            </article>
          ))}
        </div>

        <div className="notes-preview" data-reveal>
          <div className="notes-header"><span>FIELD NOTES / LATEST</span><Link href="/notes">View all notes ↗</Link></div>
          {notes.map((note) => (
            <Link className="note-row" href={`/notes/${note.slug}`} key={note.slug}>
              <span className="note-number">{note.number}</span><span className="note-title">{note.title}</span><span>{note.date}</span><span>{note.readTime}</span><i>↗</i>
            </Link>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-stamp">OPEN CHANNEL</div>
        <p>{profile.contactBody}</p>
        <h2>{profile.contactHeading}</h2>
        <div className="contact-actions">
          <a className="button button-dark" href={profile.links.linkedin} target="_blank" rel="noreferrer">Start a conversation ↗</a>
          <a className="button button-ghost dark-ghost" href={profile.links.github} target="_blank" rel="noreferrer">Follow the build ↗</a>
        </div>
      </section>

      <footer>
        <div className="footer-brand"><strong>Ci Zhu</strong><span>© 2026 / {footer.location}</span></div>
        <p>Data platforms. Business decisions. Applied AI.</p>
        <div><a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={profile.links.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href="#top">Top ↑</a></div>
      </footer>
    </main>
  );
}
