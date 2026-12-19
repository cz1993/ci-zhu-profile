import {
  aiEngineering, education, experience, leadership, notesIndex, profile, projects, seo, skillGroups, workSection,
} from "@/content/site";
import certificates from "@/profile/credentials.json";
import { AcademicIndex } from "./academic-notes";
import { Icon } from "./icons";
import { CapabilityMap, TopicIndex } from "./capability-map";
import { connections, evidence, workAreas } from "@/content/connections";
import { NoteLinks } from "./reading";
import { Highlights, Perspectives } from "./profile-shell";
import { pageMetadata, ProfileData } from "./search";

export const metadata = pageMetadata("/", seo.title, seo.description);

function Hero() {
  return (
    <>
      <section className="hero" aria-label="Introduction">
        <div className="container hero-content">
          <div className="hero-copy">
            <p className="location"><Icon name="location" size={17}/>{profile.location}</p>
            <h1>{profile.name}<span className="period" aria-hidden="true">.</span>{" "}<span className="role">{profile.role}</span></h1>
            <p className="intro">{profile.intro}</p>
            <div className="hero-actions">
              <a className="button" href={workSection}>Explore work</a>
              <a className="social" aria-label="Ci Zhu on LinkedIn" href={profile.links.linkedin}><Icon name="linkedin" size={22}/></a>
              <a className="social" aria-label="Ci Zhu on GitHub" href={profile.links.github}><Icon name="github" size={22}/></a>
            </div>
          </div>
          <a className="scroll-link" href="#highlights"><span aria-hidden="true"/>Scroll to explore</a>
        </div>
        <CapabilityMap />
      </section>
      <Highlights />
    </>
  );
}

function SelectedWork() {
  return (
    <section className="section container" id="work">
      <h2>Selected work</h2>
      <div className="work-areas">
        {workAreas.map(area => (
          <article id={area.id} key={area.id}>
            <h3>{area.title}</h3>
            <p>{area.summary}</p>
            <div className="applications">
              {connections(area.id).map(path => (
                <a key={path.id} href={`/work/${path.id}`}>
                  <Icon name="book" size={19}/>{path.need}
                </a>
              ))}
            </div>
            <details>
              <summary>Skills and results</summary>
              {connections(area.id).map(path => {
                const { credentials, study } = evidence(path);
                return (
                  <div key={path.id}>
                    <h4>{path.label}</h4>
                    <p>{path.example} {path.result}</p>
                    <p className="training">{credentials.map(item =>
                      <a key={item.id} href={`#${item.id}`}>{item.short}</a>)}</p>
                    <a className="text-link" href={`/work/${study.id}`}>{study.title}</a>
                  </div>
                );
              })}
            </details>
          </article>
        ))}
      </div>
      <TopicIndex/>
    </section>
  );
}

function CredentialDate({ date }: { date: string }) {
  const label = new Date(date).toLocaleDateString("en-CA", {
    timeZone: "UTC", year: "numeric", month: "short", day: date.length > 7 ? "numeric" : undefined,
  });
  return <time dateTime={date}>{label}</time>;
}

function Credentials() {
  return (
    <div className="credentials" id="credentials">
      <h3>Certificates</h3>
      <div>
        {certificates.map(item => (
          <article id={item.id} key={item.id}>
            <div>
              <h4>{item.title}</h4>
              <p>{item.issuer} · Earned <CredentialDate date={item.issued}/>
                {item.expires && <> · Expiry <CredentialDate date={item.expires}/></>}
              </p>
              {item.number && <small>Certificate {item.number} · Credential ID {item.credentialId}</small>}
            </div>
            {item.url && <a className="text-link" href={item.url} aria-label={`Verify ${item.short} on Microsoft Learn`}>Verify credential</a>}
          </article>
        ))}
      </div>
    </div>
  );
}

function Career() {
  return (
    <section className="section container" id="experience">
      <h2>Experience</h2>
      <div className="career">
        <div className="about">
          <div className="bio">
            <img src="/ci-zhu-portrait.webp" alt={profile.name} loading="lazy" width="1254" height="1254" />
            <p>{profile.about}</p>
          </div>
          <Perspectives />
        </div>
        <div className="timeline">
          {experience.map(job => (
            <article key={job.id}>
              <p className="eyebrow">{job.years}</p>
              <h3>{job.company}</h3>
              <h4>{job.role}</h4>
              <p>{job.detail}</p>
              {job.roles.map(role => (
                <div className="past-role" key={role.years}>
                  <span>{role.years}</span>
                  <div><h4>{role.title}</h4><p>{role.summary}</p></div>
                </div>
              ))}
              <details open={job.id === "enercare"}>
                <summary>Responsibilities and results</summary>
                {job.results.map(result => (
                  <div className="career-result" key={result.title}>
                    <h4><a href={result.href}>{result.title} <span aria-hidden="true">↗</span></a></h4>
                    <p>{result.text}</p>
                  </div>
                ))}
                {job.recognition.length > 0 && <p>{job.recognition.join(" · ")}</p>}
              </details>
            </article>
          ))}
        </div>
      </div>
      <div className="expertise">
        <details id="leadership">
          <summary>How I lead</summary>
          {leadership.map(item => <div key={item.title}><h4>{item.title}</h4><p>{item.body}</p></div>)}
        </details>
        <details id="ai-engineering">
          <summary>AI engineering</summary>
          {aiEngineering.map(item => <div key={item.title}><h4>{item.title}</h4><p>{item.detail}</p></div>)}
        </details>
        <details id="skills">
          <summary>Technical and leadership skills</summary>
          {skillGroups.map(item => <div key={item.title}><h4>{item.title}</h4><p>{item.items.join(" · ")}</p></div>)}
        </details>
        <AcademicIndex />
      </div>
      <div id="education" className="education">
        <h3>Education</h3>
        {education.map(school => (
          <article key={school.id} id={school.id}>
            <div className="school-logo"><img src={school.logo} alt="" loading="lazy"
              width={school.id === "smith" ? 750 : 1050} height={school.id === "smith" ? 750 : 421}/></div>
            <div><span>{school.years}</span><h4>{school.school}</h4><p>{school.degree}</p><p>{school.program}</p></div>
          </article>
        ))}
      </div>
      <Credentials />
    </section>
  );
}

function PublicProjects() {
  return (
    <section className="container section" id="projects">
      <div className="section-heading"><h2>Public projects</h2>
        <a className="text-link" href={profile.links.github}><Icon name="github"/>GitHub profile</a>
      </div>
      {projects.map(project => (
        <article className="project" id={project.id} key={project.id}>
          <div className="project-name">
            <div aria-hidden="true" className="project-mark">{Array.from({length: 9}, (_,i) => <span key={i} style={{ "--i": i } as React.CSSProperties}/>)}</div>
            <h3>{project.name}</h3>
            <p className="eyebrow">{project.status}</p>
          </div>
          <div>
            <h4>{project.title}</h4>
            <p>{project.summary}</p><p className="boundary">{project.boundary}</p>
            <div className="project-links">{project.links.map(link =>
              <a className="text-link" key={link.href} href={link.href}>{link.label}</a>)}</div>
            <details>
              <summary>My contribution and approach</summary>
              <p>{project.problem}</p><p>{project.contribution}</p>
              <ul>{project.approach.map(text => <li key={text}>{text}</li>)}</ul>
              <p>{project.technology.join(" · ")}</p>
            </details>
          </div>
        </article>
      ))}
    </section>
  );
}

export default function Home() {
  return (
    <main id="main">
      <ProfileData />
      <Hero />
      <SelectedWork />
      <Career />
      <PublicProjects />
      <section className="container section" id="now">
        <div className="section-heading"><h2>Field notes</h2><a className="text-link" href={notesIndex}>All field notes</a></div>
        <NoteLinks />
      </section>
      <section className="contact container" id="contact">
        <h2>Let’s connect<span className="period">.</span></h2>
        <a className="button" href={profile.links.linkedin}><Icon name="linkedin"/>Message me on LinkedIn</a>
      </section>
    </main>
  );
}
