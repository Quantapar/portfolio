import { type Project } from "../data/projects";
import { EMAIL, links, SITE_DESCRIPTION, SITE_NAME, USERNAME } from "../data/site";
import { SITE_URL } from "./seo";

/**
 * Facts about the site for search engines and agents, read from the same data the pages show.
 * None of it is drawn on screen: it rides along in each page's HTML as JSON-LD.
 */

const PERSON_ID = `${SITE_URL}/#person`;

/** What a client can hire for, in the words they would search with. */
export const SERVICES = [
  "Landing pages and marketing sites",
  "Product UI and design systems",
  "Interaction design and UI animation",
  "Interactive 3D, WebGL and SVG experiences",
  "Mobile web interfaces",
] as const;

export const SKILLS = [
  "Design engineering",
  "UI design",
  "Interaction design",
  "UI animation",
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Motion (Framer Motion)",
  "WebGL",
  "Three.js",
  "SVG",
] as const;

export function projectTitle(project: Project) {
  return `${project.title1} ${project.title2}`.trim();
}

export function projectUrl(project: Project) {
  return `${SITE_URL}/work/${project.slug}`;
}

function absolute(src: string) {
  return src.startsWith("/") ? `${SITE_URL}${src}` : src;
}

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: SITE_URL,
  mainEntity: {
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE_NAME,
    alternateName: USERNAME,
    jobTitle: "Design Engineer",
    description: `${SITE_DESCRIPTION} Available for freelance projects.`,
    url: SITE_URL,
    email: `mailto:${EMAIL}`,
    image: `${SITE_URL}/og-image.png`,
    homeLocation: { "@type": "Country", name: "India" },
    sameAs: [links.x, links.linkedin, links.github],
    knowsAbout: SKILLS,
    makesOffer: SERVICES.map((name) => ({
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      itemOffered: { "@type": "Service", name },
    })),
    potentialAction: {
      "@type": "ScheduleAction",
      name: "Book a 30 minute call",
      target: links.cal,
    },
  },
};

function creativeWork(project: Project) {
  const sameAs = [project.liveUrl, project.sourceUrl, project.postUrl].filter(Boolean);

  return {
    "@type": "CreativeWork",
    "@id": `${projectUrl(project)}#work`,
    name: projectTitle(project),
    url: projectUrl(project),
    description: project.summary,
    abstract: project.useCase,
    dateCreated: String(project.year),
    keywords: project.tech?.join(", "),
    ...(project.src ? { image: absolute(project.src) } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    creator: { "@type": "Person", "@id": PERSON_ID, name: SITE_NAME, url: SITE_URL },
  };
}

export function projectJsonLd(project: Project) {
  return { "@context": "https://schema.org", ...creativeWork(project) };
}

export function workIndexJsonLd(items: Project[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Work · ${SITE_NAME}`,
    url: `${SITE_URL}/work`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: creativeWork(project),
      })),
    },
  };
}
