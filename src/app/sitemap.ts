import type { MetadataRoute } from "next";
import { projects } from "../data/projects";
import { SITE_URL } from "../lib/seo";

type Entry = Omit<MetadataRoute.Sitemap[number], "url" | "lastModified"> & { path: string };

/** Products are the case studies a client reads; the experiments are smaller pieces. */
const PROJECT_PRIORITY = { product: 0.7, component: 0.5 } as const;

export default function sitemap(): MetadataRoute.Sitemap {
  // The sitemap is written at build time, so this is the date of the deploy that last changed it.
  const lastModified = new Date();

  const entries: Entry[] = [
    { path: "/", changeFrequency: "monthly", priority: 1 },
    { path: "/work", changeFrequency: "weekly", priority: 0.8 },
    ...projects.map((project) => ({
      path: `/work/${project.slug}`,
      changeFrequency: "yearly" as const,
      priority: PROJECT_PRIORITY[project.type],
    })),
    { path: "/llms.txt", changeFrequency: "monthly", priority: 0.5 },
    { path: "/llms-full.txt", changeFrequency: "monthly", priority: 0.5 },
  ];

  return entries.map(({ path, ...entry }) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified,
    ...entry,
  }));
}
