import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="container reading-index">
      <p className="eyebrow">404</p>
      <h1>Page not found<span className="period">.</span></h1>
      <p>Try <Link className="text-link" href="/#work">selected work</Link> or browse <Link className="text-link" href="/notes">field notes</Link>.</p>
    </main>
  );
}
