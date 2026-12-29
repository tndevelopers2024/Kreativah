import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }, { url: `${site.url}/about` }, { url: `${site.url}/services` }, { url: `${site.url}/industries` }, { url: `${site.url}/work` }, { url: `${site.url}/blog` }, { url: `${site.url}/privacy` }, { url: `${site.url}/terms` }, { url: `${site.url}/contact` }, ...services.map((s) => ({ url: `${site.url}/services/${s.slug}` })), ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}` }))];
}
