import Link from "next/link";
import { NoteLinks } from "@/app/reading";
import { pageMetadata, ReadingData } from "@/app/search";
import { seo } from "@/content/site";

export const metadata = pageMetadata("/notes", seo.notesTitle, seo.notesDescription);

export default function NotesPage() {
  return (
    <main id="main" className="container reading-index">
      <ReadingData path="/notes" title={seo.notesTitle} description={seo.notesDescription} type="CollectionPage"/>
      <Link className="text-link" href="/">Return to profile</Link>
      <h1>Field notes<span className="period">.</span></h1>
      <p>What I’ve learned about moving reports, keeping knowledge current and testing AI in real workflows.</p>
      <NoteLinks heading="h2"/>
    </main>
  );
}
