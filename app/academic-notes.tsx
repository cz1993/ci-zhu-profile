import { foundations } from "@/content/foundations";
import { knowledge } from "@/content/universe";

type Concept = keyof typeof knowledge;

export function AcademicNotes({ id }: { id: Concept }) {
  const study = foundations[id];
  return (
    <div className="academic-notes">
      <p>{knowledge[id][1]}</p>
      {study.sections.map(([heading, explanation]) => (
        <section key={heading}>
          <h4>{heading}</h4>
          <p>{explanation}</p>
        </section>
      ))}
      <div className="reading-sources">
        <h4>Further reading</h4>
        {study.reading.map(([title, url]) => (
          <a key={url} href={url}>
            {title} ↗
          </a>
        ))}
      </div>
    </div>
  );
}

// Also provide stable, server-rendered targets for topic links without JavaScript.
export function AcademicIndex() {
  return (
    <details id="foundations">
      <summary>Academic foundations and applications</summary>
      <div>
        {(Object.keys(knowledge) as Concept[]).map((id) => (
          <details key={id}>
            <summary>{knowledge[id][0]}</summary>
            <div id={"study-" + id}>
              <AcademicNotes id={id} />
            </div>
          </details>
        ))}
      </div>
    </details>
  );
}
