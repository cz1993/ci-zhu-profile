import type { MetadataRoute } from "next";
import { caseStudies, notes, profile } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/", "/notes", "/viberoll/",
    ...notes.map((note) => `/notes/${note.slug}`),
    ...caseStudies.map((item) => `/work/${item.id}`),
  ].map((path) => ({ url: new URL(path, profile.links.website).href }));
}
