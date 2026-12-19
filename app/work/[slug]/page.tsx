import { notFound } from "next/navigation";
import { caseStudies, notes, workSection } from "@/content/site";
import { caseDetails } from "@/content/case-details";
import { Byline, Related, Sections } from "@/app/reading";
import { pageMetadata, ReadingData } from "@/app/search";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map(item => ({ slug: item.id }));
}

async function getCase({ params }: Props) {
  const { slug } = await params;
  return caseStudies.find(item => item.id === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const item = await getCase(props);
  return pageMetadata(`/work/${item.id}`, item.title, item.summary, true);
}

export default async function CasePage(props: Props) {
  const item = await getCase(props);
  const note = notes.find(entry => entry.caseId === item.id);
  return (
    <main id="main" className="reading container">
      <ReadingData path={`/work/${item.id}`} type="Article" title={item.title} description={item.summary}/>
      <a className="text-link" href={"/" + workSection}>Selected work</a>
      <article>
        <header>
          <p className="eyebrow">{item.tag}</p>
          <h1>{item.title}</h1>
          <p>{item.summary}</p>
          <Byline/>
        </header>
        <section className="result" id={"resultId" in item ? item.resultId : undefined}>
          <h2>Outcome</h2><p>{item.outcome}</p>
          {"comparison" in item && (
            <figure className="comparison">
              <figcaption>{item.comparison.caption}</figcaption>
              {item.comparison.rows.map(row => (
                <div key={row.label}>
                  <span>{row.label}</span><strong>{row.percent}%</strong>
                  <div className="comparison-track" aria-hidden="true">
                    <div style={{ width: row.percent + "%" }}/>
                  </div>
                </div>
              ))}
            </figure>
          )}
        </section>
        <Sections sections={caseDetails[item.id]}/>
        <ul className="topics">{item.stack.map(term => <li key={term}>{term}</li>)}</ul>
      </article>
      <Related caseId={item.related} note={note}/>
    </main>
  );
}
