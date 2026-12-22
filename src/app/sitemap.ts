import type { MetadataRoute } from "next";
import { caseStudies } from "../data/caseStudies";
import { guides } from "../data/guides";
import { projects } from "../data/projects";
import { services } from "../data/services";
import { SITE_URL } from "../lib/seo";

type Entry = Omit<MetadataRoute.Sitemap[number], "url" | "lastModified"> & { path: string };

/** Products are the case studies a client reads; the experiments are smaller pieces. */
const PROJECT_PRIORITY = { product: 0.7, component: 0.5 } as const;

export default function sitemap(): MetadataRoute.Sitemap {
  // The sitemap is written at build time, so this is the date of the deploy that last changed it.
  const lastModified = new Date();

  const entries: Entry[] = [
    { path: "/", changeFrequency: "monthly", priority: 1 },
    // Where a client decides to hire: ranked just under the home page.
    { path: "/hire", changeFrequency: "monthly", priority: 0.9 },
    { path: "/services", changeFrequency: "monthly", priority: 0.9 },
    ...services.map((service) => ({
      path: `/services/${service.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { path: "/work", changeFrequency: "weekly", priority: 0.8 },
    { path: "/case-studies", changeFrequency: "monthly", priority: 0.8 },
    ...caseStudies.map((study) => ({
      path: `/case-studies/${study.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { path: "/guides", changeFrequency: "monthly", priority: 0.6 },
    ...guides.map((guide) => ({
      path: `/guides/${guide.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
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
