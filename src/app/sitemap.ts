import type { MetadataRoute } from "next";

import { PROJECTS } from "@/content/projects";
import { NAV, SITE } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...NAV.map(({ href }) => href), ...PROJECTS.map(({ slug }) => `/portfolio/${slug}`)];
  return paths.map((path) => ({ url: new URL(path, SITE.url).href }));
}
