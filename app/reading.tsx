import Link from "next/link";
import { caseStudies, notes, profile } from "@/content/site";
import { Icon } from "./icons";

function NoteDate({ date }: { date: string }) {
  const label = new Date(date).toLocaleDateString("en-CA", { timeZone: "UTC", month: "long", year: "numeric" });
  return <time dateTime={date}>{label}</time>;
}

export function NoteLinks({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  return (
    <div className="note-list">
      {notes.map(note => (
        <a key={note.slug} href={`/notes/${note.slug}`}>
          <Icon name="book" size={24} />
          <div><Heading>{note.title}</Heading><p>{note.excerpt}</p></div>
          <span><NoteDate date={note.date}/></span>
        </a>
      ))}
    </div>
  );
}

export function Byline({ note }: { note?: typeof notes[number] }) {
  return (
    <p className="byline">
      <Link href="/#experience"><img src="/ci-zhu-portrait.webp" alt="" width="34" height="34" />{profile.name}</Link>
      {note && <span><NoteDate date={note.date}/> · Updated <NoteDate date={note.modified}/></span>}
    </p>
  );
}

export function Sections({ sections }: { sections: { id?: string; heading: string; paragraphs: string[] }[] }) {
  return sections.map(section => (
    <section key={section.heading} id={section.id}>
      <h2>{section.heading}</h2>
      {section.paragraphs.map(text => <p key={text}>{text}</p>)}
    </section>
  ));
}

export function Related({ caseId, note }: { caseId: string; note?: typeof notes[number] }) {
  const item = caseStudies.find(entry => entry.id === caseId)!;
  return (
    <aside className="related">
      <h2>Related reading</h2>
      <a href={`/work/${item.id}`}>{item.title}</a>
      {note && <a href={`/notes/${note.slug}`}>{note.title}</a>}
    </aside>
  );
}
