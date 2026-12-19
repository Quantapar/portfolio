import { experience } from "../data/experience";
import {
  availableSince,
  awards,
  clientWork,
  describedAs,
  education,
  engagements,
  founded,
  location,
  openToWork,
  process,
  roles,
  services,
} from "../data/profile";
import { type Project } from "../data/projects";
import { EMAIL, links, SITE_NAME, USERNAME } from "../data/site";
import { SITE_URL } from "./seo";

/**
 * Facts about the site for search engines and agents, read from the same data the pages show.
 * None of it is drawn on screen: it rides along in each page's HTML as JSON-LD.
 */

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const ADDRESS_ID = `${SITE_URL}/#address`;
const WORK_ID = `${SITE_URL}/work`;

/** What a client can hire for, in the words they would search with. */
export const SERVICES = services;

export const SKILLS = [
  "Design engineering",
  "UI design",
  "UX design",
  "Product design",
  "Web design",
  "Design systems",
  "Interaction design",
  "UI animation",
  "Accessibility",
  "Figma",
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

const list = (items: readonly string[]) =>
  new Intl.ListFormat("en", { type: "conjunction" }).format(items);

const sentence = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "Apr 2026" from the experience data, as the ISO "2026-04" that schema.org dates expect. */
function isoMonth(period: string) {
  const [month, year] = period.split(" ");
  return `${year}-${String(MONTHS.indexOf(month) + 1).padStart(2, "0")}`;
}

const india = { "@type": "Country", name: location.country };
const self = { "@id": PERSON_ID };

const availability = openToWork
  ? ` Open to work as of ${availableSince}: ${list(engagements.map((kind) => kind.toLowerCase()))}, remote and worldwide.`
  : "";

// Agents quote clients with the role held, so each engagement keeps its role. Ones the resume
// dates as finished are past roles (alumniOf); the rest sit under the freelance work that is ongoing.
const pastJobs = new Map(
  experience.filter((job) => job.period.end !== "Present").map((job) => [job.company, job.period]),
);

function engagement(property: "worksFor" | "alumniOf", work: (typeof clientWork)[number]) {
  const period = pastJobs.get(work.name);
  return {
    "@type": "OrganizationRole",
    [property]: { "@type": "Organization", name: work.name },
    roleName: work.role,
    description: work.summary,
    ...(period ? { startDate: isoMonth(period.start), endDate: isoMonth(period.end) } : {}),
  };
}

const freelance = experience.find((job) => job.company === "Freelance");

// Each offer gets an id so the freelance practice can list the same services without restating
// them. No seller: makesOffer on the person already says who sells.
const offers = SERVICES.map((name, index) => ({
  "@type": "Offer",
  "@id": `${SITE_URL}/#service-${index + 1}`,
  itemOffered: { "@type": "Service", name },
  areaServed: "Worldwide",
}));

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE_NAME,
  alternateName: USERNAME,
  jobTitle: roles[0],
  description: `${SITE_NAME} is a ${roles[0]} in ${location.city}, ${location.country}, also working as ${list(roles.slice(1))}.${availability}`,
  disambiguatingDescription: `${sentence(list(describedAs))}. ${process}`,
  url: SITE_URL,
  email: `mailto:${EMAIL}`,
  image: `${SITE_URL}/og-image.png`,
  sameAs: [links.x, links.linkedin, links.github],
  address: {
    "@type": "PostalAddress",
    "@id": ADDRESS_ID,
    addressLocality: location.city,
    addressRegion: location.region,
    addressCountry: location.countryCode,
  },
  workLocation: { "@type": "Place", name: "Remote, worldwide" },
  hasOccupation: roles.map((name, index) => ({
    "@type": "Occupation",
    name,
    occupationLocation: india,
    // The full skill list once, on the title he goes by, rather than repeated on every role.
    ...(index === 0 ? { skills: SKILLS.join(", ") } : {}),
  })),
  knowsAbout: SKILLS,
  knowsLanguage: "English",
  // A degree still in progress: membership in the university, not an alumni or held credential.
  memberOf: {
    "@type": "OrganizationRole",
    memberOf: { "@type": "CollegeOrUniversity", name: education.school },
    roleName: `Student, ${education.degree}, ${education.years}`,
  },
  worksFor: clientWork.filter((work) => !pastJobs.has(work.name)).map((work) => engagement("worksFor", work)),
  alumniOf: clientWork.filter((work) => pastJobs.has(work.name)).map((work) => engagement("alumniOf", work)),
  award: awards.map((award) => `${award.title} for ${award.for}`),
  makesOffer: offers,
  ...(openToWork
    ? { seeks: engagements.map((name) => ({ "@type": "Demand", name })) }
    : {}),
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Hiring and project enquiries",
    email: EMAIL,
    url: links.cal,
  },
  potentialAction: {
    "@type": "ScheduleAction",
    name: "Book a 30 minute call",
    target: links.cal,
  },
};

export const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "en",
      publisher: self,
    },
    {
      "@type": "ProfilePage",
      url: SITE_URL,
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: self,
      // Build time: the page is static, so it changes only when the site is rebuilt.
      dateModified: new Date().toISOString(),
    },
    person,
    {
      // The freelance practice under his own name, so "hire a web designer in India" can land on a business too.
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#freelance`,
      name: `${SITE_NAME}, ${roles[0]}`,
      url: SITE_URL,
      email: EMAIL,
      founder: self,
      ...(freelance ? { foundingDate: isoMonth(freelance.period.start) } : {}),
      address: { "@id": ADDRESS_ID },
      areaServed: "Worldwide",
      makesOffer: offers.map((offer) => ({ "@id": offer["@id"] })),
    },
    {
      "@type": "Organization",
      "@id": `${founded.url}/#organization`,
      name: founded.name,
      url: founded.url,
      description: founded.summary,
      founder: self,
    },
  ],
};

const workCollection = { "@type": "CollectionPage", "@id": WORK_ID, url: WORK_ID, name: `Work · ${SITE_NAME}` };

function creativeWork(project: Project) {
  const sameAs = [project.liveUrl, project.sourceUrl, project.postUrl].filter(Boolean);

  return {
    "@type": "CreativeWork",
    "@id": `${projectUrl(project)}#work`,
    name: projectTitle(project),
    url: projectUrl(project),
    description: project.summary,
    abstract: project.useCase,
    genre: project.type === "product" ? "Web design and development" : "UI component and interaction design",
    inLanguage: "en",
    dateCreated: String(project.year),
    keywords: project.tech?.join(", "),
    ...(project.featureBadge ? { award: project.featureBadge.title } : {}),
    ...(project.src ? { image: absolute(project.src) } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    creator: { "@type": "Person", "@id": PERSON_ID, name: SITE_NAME, url: SITE_URL },
  };
}

export function projectJsonLd(project: Project) {
  return { "@context": "https://schema.org", ...creativeWork(project), isPartOf: workCollection };
}

export function workIndexJsonLd(items: Project[]) {
  return {
    "@context": "https://schema.org",
    ...workCollection,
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
