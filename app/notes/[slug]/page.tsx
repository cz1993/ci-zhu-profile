import Link from "next/link";
import { notFound } from "next/navigation";
import { notes } from "@/content/site";
import { Byline, Related, Sections } from "@/app/reading";
import { pageMetadata, ReadingData } from "@/app/search";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return notes.map(note => ({ slug: note.slug }));
}

async function getNote({ params }: Props) {
  const { slug } = await params;
  return notes.find(note => note.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const note = await getNote(props);
  return pageMetadata(`/notes/${note.slug}`, note.title, note.excerpt, true);
}

export default async function NotePage(props: Props) {
  const note = await getNote(props);
  const next = notes[(notes.indexOf(note) + 1) % notes.length];
  return (
    <main id="main" className="reading container">
      <ReadingData path={`/notes/${note.slug}`} title={note.title} description={note.excerpt} type="BlogPosting" modified={note.modified} />
      <Link className="text-link" href="/notes">All field notes</Link>
      <article>
        <header>
          <h1>{note.title}</h1><p>{note.excerpt}</p>
          <Byline note={note}/>
        </header>
        <Sections sections={note.sections}/>
      </article>
      <Related caseId={note.caseId} note={next}/>
    </main>
  );
}
