import type { MetadataRoute } from "next";
import { profile } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", profile.links.website).href,
  };
}
