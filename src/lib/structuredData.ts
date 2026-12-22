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
  pricing,
  process,
  roles,
  services,
} from "../data/profile";
import type { CaseStudy, Guide, Price, Service } from "../data/pages.types";
import { type Project } from "../data/projects";
import { services as servicePages } from "../data/services";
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
    [property]: { "@type": "Organization", name: work.name, ...("url" in work ? { url: work.url } : {}) },
    roleName: work.role,
    description: work.summary,
    ...(period ? { startDate: isoMonth(period.start), endDate: isoMonth(period.end) } : {}),
  };
}

const freelance = experience.find((job) => job.company === "Freelance");

/** A "from" price, per month for a retainer, as schema.org reads it. */
function priceSpecification(price: Price) {
  return {
    "@type": price.per === "month" ? "UnitPriceSpecification" : "PriceSpecification",
    minPrice: price.from,
    priceCurrency: pricing.currency,
    ...(price.per === "month" ? { unitText: "MONTH", ...(price.note ? { description: price.note } : {}) } : {}),
  };
}

const servicePageUrl = (service: Service) => `${SITE_URL}/services/${service.slug}`;

// Each offer gets an id so the freelance practice and the service pages can point at the same one
// without restating it. No seller: makesOffer on the person already says who sells.
const offers = [
  ...servicePages.map((service) => ({
    "@type": "Offer",
    "@id": `${servicePageUrl(service)}#offer`,
    url: servicePageUrl(service),
    itemOffered: { "@type": "Service", name: service.name, description: service.summary },
    priceSpecification: priceSpecification(service.price),
    areaServed: "Worldwide",
  })),
  {
    "@type": "Offer",
    "@id": `${SITE_URL}/#hourly`,
    itemOffered: { "@type": "Service", name: "Design and frontend work by the hour" },
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      minPrice: pricing.hourly.min,
      maxPrice: pricing.hourly.max,
      priceCurrency: pricing.currency,
      unitText: "HOUR",
    },
    areaServed: "Worldwide",
  },
  // The wider list of what he makes, for searches that name a kind of work rather than a package.
  ...SERVICES.map((name, index) => ({
    "@type": "Offer",
    "@id": `${SITE_URL}/#service-${index + 1}`,
    itemOffered: { "@type": "Service", name },
    areaServed: "Worldwide",
  })),
];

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
      priceRange: `$${pricing.hourly.min} to $${pricing.hourly.max} an hour; projects from $${Math.min(...servicePages.map((service) => service.price.from))}`,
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

function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

function faqPage(url: string, faq: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

const provider = { "@type": "Person", "@id": PERSON_ID, name: SITE_NAME, url: SITE_URL };

export function serviceJsonLd(service: Service) {
  const url = servicePageUrl(service);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.name,
        serviceType: service.name,
        description: service.summary,
        url,
        provider,
        areaServed: "Worldwide",
        offers: [
          {
            "@type": "Offer",
            "@id": `${url}#offer`,
            url,
            priceSpecification: priceSpecification(service.price),
          },
          ...(service.upgrade
            ? [{ "@type": "Offer", name: service.upgrade.name, url, priceSpecification: priceSpecification(service.upgrade) }]
            : []),
        ],
      },
      faqPage(url, service.faq),
      breadcrumbs([
        { name: "Home", path: "" },
        { name: "Services", path: "/services" },
        { name: service.name, path: `/services/${service.slug}` },
      ]),
    ],
  };
}

export function servicesIndexJsonLd() {
  const url = `${SITE_URL}/services`;

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": url,
    url,
    name: `Services and prices · ${SITE_NAME}`,
    about: { "@id": PERSON_ID },
    mainEntity: {
      "@type": "OfferCatalog",
      name: `Services by ${SITE_NAME}`,
      itemListElement: servicePages.map((service) => ({
        "@type": "Offer",
        url: servicePageUrl(service),
        itemOffered: { "@type": "Service", name: service.name, description: service.summary, provider },
        priceSpecification: priceSpecification(service.price),
      })),
    },
  };
}

export function hireJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/hire`,
    url: `${SITE_URL}/hire`,
    name: `Hire ${SITE_NAME}`,
    about: { "@id": PERSON_ID },
    mainEntity: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
  };
}

export function caseStudyJsonLd(study: CaseStudy) {
  const path = `/case-studies/${study.slug}`;
  const url = `${SITE_URL}${path}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: study.title,
        description: study.description,
        abstract: study.summary,
        url,
        mainEntityOfPage: url,
        inLanguage: "en",
        datePublished: study.updated,
        dateModified: study.updated,
        author: provider,
        publisher: provider,
        image: `${SITE_URL}/og-image.png`,
        about: { "@type": "CreativeWork", name: `${study.client} website`, url: study.live, creator: provider },
      },
      breadcrumbs([
        { name: "Home", path: "" },
        { name: "Case studies", path: "/case-studies" },
        { name: study.client, path },
      ]),
    ],
  };
}

export function guideJsonLd(guide: Guide) {
  const url = `${SITE_URL}/guides/${guide.slug}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: guide.title,
        description: guide.description,
        abstract: guide.summary,
        url,
        mainEntityOfPage: url,
        inLanguage: "en",
        datePublished: guide.updated,
        dateModified: guide.updated,
        author: provider,
        publisher: provider,
        image: `${SITE_URL}/og-image.png`,
      },
      ...(guide.faq?.length ? [faqPage(url, guide.faq)] : []),
      breadcrumbs([
        { name: "Home", path: "" },
        { name: "Guides", path: "/guides" },
        { name: guide.title, path: `/guides/${guide.slug}` },
      ]),
    ],
  };
}
