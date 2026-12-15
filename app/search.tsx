import credentials from "@/profile/credentials.json";
import { experienceTopics, knowledge } from "@/content/universe";
import type { Metadata } from "next";
import { education, experience, profile, seo } from "@/content/site";

export const absolute = (path: string) => new URL(path, profile.links.website).href;
const person = {
  "@type": "Person",
  "@id": absolute("/#ci-zhu"),
  name: profile.name,
  url: profile.links.website,
};
const site = { "@type": "WebSite", "@id": absolute("/#website"), url: profile.links.website, name: profile.name };
const image = { url: absolute("/og.png"), width: 1200, height: 630, alt: "Ci Zhu, Data & AI Leader" };

export function pageMetadata(path: string, title: string, description: string, article = false): Metadata {
  const shared = {
    title: path === "/" ? title : `${title} — ${profile.name}`,
    description,
    images: [image],
  };
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: absolute(path) },
    openGraph: {
      ...shared,
      siteName: profile.name,
      locale: "en_CA",
      type: article ? "article" : "website",
      url: absolute(path),
    },
    twitter: { ...shared, card: "summary_large_image" },
  };
}

function JsonLd({ graph }: { graph: object[] }) {
  const data = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: data }} />;
}

export function ProfileData() {
  return <JsonLd graph={[
    site,
    {
      ...person,
      image: absolute("/ci-zhu-portrait.jpeg"),
      jobTitle: experience[0].role,
      worksFor: { "@type": "Organization", name: experience[0].company },
      alumniOf: education.map(({ school }) => ({ "@type": "EducationalOrganization", name: school })),
      knowsAbout: [...Object.values(knowledge), ...Object.values(experienceTopics)].map(([title]) => title),
      hasCredential: credentials.map(item => ({
        "@type": "EducationalOccupationalCredential",
        name: item.title,
        identifier: item.credentialId,
        url: item.url ?? absolute("/#" + item.id),
        recognizedBy: { "@type": "Organization", name: item.issuer },
      })),
      sameAs: [profile.links.github, profile.links.linkedin],
      description: seo.description,
    },
    {
      "@type": "ProfilePage",
      "@id": absolute("/#profile"),
      url: profile.links.website,
      name: seo.title,
      isPartOf: { "@id": site["@id"] },
      mainEntity: { "@id": person["@id"] },
    },
  ]} />;
}

type ReadingPage = {
  path: string;
  title: string;
  description: string;
  modified?: string;
  type: "CollectionPage" | "Article" | "BlogPosting";
};

export function ReadingData({ path, title, description, type, modified }: ReadingPage) {
  const url = absolute(path);
  return <JsonLd graph={[
    person,
    {
      "@type": type,
      "@id": url + "#content",
      url, name: title, description,
      author: { "@id": person["@id"] },
      isPartOf: { "@id": site["@id"] },
      ...(type !== "CollectionPage" && {
        headline: title, mainEntityOfPage: url, image: image.url, dateModified: modified,
      }),
    },
  ]} />;
}
