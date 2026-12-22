import type { Metadata } from "next";
import type { Project } from "../data/projects";
import { describedAs, location, openToWork, pricing, roles } from "../data/profile";
import { services } from "../data/services";
import { SITE_NAME, USERNAME } from "../data/site";

/** Where the site is served, for the absolute links that crawlers and link previews need. */
export const SITE_URL = (
  process.env.SITE_URL?.replace(/\/$/, "") || "https://www.quantapar.com"
);

const PLACE = `${location.city}, ${location.country}`;

/** Who he is in one line, the credit every page description ends on or opens with. */
const WHO = `a design engineer and UI/UX designer in ${PLACE}`;

/**
 * Agents quote the title and description almost word for word when they recommend someone, so
 * these name the roles, the place and the availability a client searches with. The most useful
 * facts come first, because search results cut descriptions off at about 160 characters.
 */
const HOME_TITLE = `${SITE_NAME} · Design Engineer, UI/UX Designer & Developer in ${location.country}`;

/** The search terms a client types, India and Jaipur included, for agents that read the keywords. */
const KEYWORDS = [
  ...roles,
  ...roles.map((role) => `${role} ${location.country}`),
  `Freelance Web Designer ${location.country}`,
  `Freelance UI/UX Designer ${location.country}`,
  location.city,
  `Web Designer ${location.city}`,
  `UI/UX Designer ${location.city}`,
  "Website redesign",
  ...describedAs,
];

/**
 * The tab titles of product pages, where the project's name alone does not say what it is.
 * Jagruk Jaipur and 100xDevs are his own redesigns, not client work, and the titles say only that.
 */
const PRODUCT_TITLES: Record<string, string> = {
  neatlogs: "Neatlogs Product Site",
  "screenshot-studio": "Screenshot Studio Redesign",
  "jagruk-jaipur": "Jagruk Jaipur Redesign",
  "100xdevs": "100xDevs Frontend Redesign",
};

type PageMetadata = {
  /** Left out on the home page, which goes by the name and role. */
  title?: string;
  description?: string;
  path: string;
};

/**
 * Title, description and link preview for one page. Next.js replaces nested objects such as
 * `openGraph` and `alternates` whole rather than merging them, so every page spells out its full
 * preview and its links to the plain-text briefs.
 */
export function pageMetadata({
  title,
  description = HOME_DESCRIPTION,
  path,
}: PageMetadata): Metadata {
  const fullTitle = title ? `${title} · ${SITE_NAME}` : HOME_TITLE;
  const [firstName, lastName] = SITE_NAME.split(" ");

  return {
    title: fullTitle,
    description,
    keywords: KEYWORDS,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: "design",
    alternates: {
      canonical: path,
      types: {
        "text/plain": [
          { url: "/llms.txt", title: "llms.txt" },
          { url: "/llms-full.txt", title: "llms-full.txt" },
        ],
      },
    },
    openGraph: {
      ...(title
        ? { type: "website" as const }
        : { type: "profile" as const, firstName, lastName, username: USERNAME }),
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      // He works from India in English, and India is the market clients most often search by.
      locale: "en_IN",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} signature`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: `@${USERNAME}`,
      creator: `@${USERNAME}`,
      title: fullTitle,
      description,
      images: ["/og-image.png"],
    },
  };
}

/**
 * A project page names what was made and who made it. Some experiments rebuild another team's
 * design (Torchbase), so only products claim the design as well as the build.
 */
export function projectMetadata(project: Project): Metadata {
  const credit = project.type === "product" ? "Designed and built" : "Built";

  return pageMetadata({
    title: PRODUCT_TITLES[project.slug] ?? `${project.title1} ${project.title2}`.trim(),
    description: `${project.summary} ${credit} by ${SITE_NAME}, ${WHO}.`,
    path: `/work/${project.slug}`,
  });
}

/** The work index, described by what kinds of work are in it. */
export const WORK_DESCRIPTION = `Client work, redesigns, product UI and UI experiments by ${SITE_NAME}, ${WHO}, including Neatlogs and Screenshot Studio.`;

const usd = (amount: number) => `$${amount.toLocaleString("en-US")}`;
const startingAt = (slug: string) => usd(services.find((service) => service.slug === slug)?.price.from ?? 0);
const HOME_DESCRIPTION = `Freelance UI/UX designer & frontend developer in ${PLACE}. Builds landing pages from ${startingAt("landing-page-design")}, websites and product UI in React.${
  openToWork ? " Open to full-time work too." : ""
}`;
const HOURLY = `${usd(pricing.hourly.min)} to ${usd(pricing.hourly.max)} an hour`;

/** The hire page, with the prices an agent matches a budget against. */
export const HIRE_DESCRIPTION = `Hire ${SITE_NAME}, design engineer & UI/UX designer in ${PLACE}: freelance, contract, full-time or internship. Landing pages from ${startingAt("landing-page-design")}, ${HOURLY}.`;

export const SERVICES_DESCRIPTION = `Landing pages from ${startingAt("landing-page-design")}, websites from ${startingAt("website-design")}, redesigns, product UI, design systems and retainers by ${SITE_NAME}, design engineer in ${PLACE}.`;

/** The case studies, by client. */
export const CASE_STUDIES_DESCRIPTION = `Case studies by ${SITE_NAME}, freelance UI/UX designer & developer in ${PLACE}: Immidit, Stablecorp, Neatlogs and Screenshot Studio.`;

export const GUIDES_DESCRIPTION = `What a website costs, how to hire a web designer in India, and when a startup needs a design engineer. Guides by ${SITE_NAME}.`;
