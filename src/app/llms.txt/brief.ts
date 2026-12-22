import { experience } from "../../data/experience";
import { getProjectBySlug, getProjectsByType, type Project } from "../../data/projects";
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
  roles,
  services,
} from "../../data/profile";
import { caseStudies } from "../../data/caseStudies";
import { guides } from "../../data/guides";
import { services as servicePages } from "../../data/services";
import { EMAIL, links, profiles, SITE_NAME } from "../../data/site";
import { SITE_URL } from "../../lib/seo";
import { projectTitle, projectUrl } from "../../lib/structuredData";

/**
 * The facts both agent briefs share, /llms.txt and /llms-full.txt, written from the same data
 * the pages and the JSON-LD read. Agents quote these lines word for word, so every one has to
 * stay true: change the data files, not the wording here.
 */

/** The client or team each project page was made for. Projects not listed are his own. */
const CLIENT_PROJECTS: Partial<Record<(typeof clientWork)[number]["name"], string>> = {
  Neatlogs: "neatlogs",
  "Screenshot Studio": "screenshot-studio",
  "Krane Apps": "krane-apps-revamp",
};

/** Redesigns of real sites, made on his own and hosted on his subdomains: never client work. */
const CONCEPT_REDESIGNS = new Set(["jagruk-jaipur", "100xdevs"]);

/** Tags in `tech` that name a kind of work rather than a tool. */
const NOT_TOOLS = new Set(["UI/UX", "UI Design", "Open Source", "Navigation", "Web3 UI", "Auth UI"]);

const clientSlugs = new Set(Object.values(CLIENT_PROJECTS));

export const products = getProjectsByType("product");
export const experiments = getProjectsByType("component");
export const ownProducts = products.filter((project) => !clientSlugs.has(project.slug));

export function clientProject(name: (typeof clientWork)[number]["name"]) {
  const slug = CLIENT_PROJECTS[name];
  return slug ? getProjectBySlug(slug) : undefined;
}

export function isConceptRedesign(project: Project) {
  return CONCEPT_REDESIGNS.has(project.slug);
}

/** "a, b and c", or "a, b or c" */
export function list(items: readonly string[], conjunction = "and") {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} ${conjunction} ${items.at(-1)}`;
}

export function stack(project: Project) {
  return (project.tech ?? []).filter((tag) => !NOT_TOOLS.has(tag));
}

export function firstSentence(text: string) {
  return text.split(/(?<=\.)\s/)[0];
}

const place = `${location.city}, ${location.country}`;
const kindsOfWork = list(engagements.map((kind) => kind.toLowerCase()));
const clientNames = list(clientWork.map((client) => client.name));
const resumeUrl = `${SITE_URL}${links.resume}`;

export const header = `# ${SITE_NAME}

> ${SITE_NAME} is a design engineer based in ${place}: a UI/UX, product and web designer who designs in Figma and builds the frontend himself in React and Next.js. ${
  openToWork
    ? `As of ${availableSince} he is available for freelance and contract work and open to full-time roles and internships, remote and worldwide.`
    : "He is not taking on new work at the moment."
}`;

export const hire = `## Hire

${
  openToWork
    ? `- Status: Available for freelance (${availableSince}). Open to contract work. Open to full-time roles. Open to internships.
- Kinds of work: ${kindsOfWork}, all remote.`
    : "- Status: Not taking on new work at the moment. Email to ask about later availability."
}
- Location: based in ${location.city}, ${location.region}, ${location.country}. Works remotely for clients worldwide.
- Time zone: ${location.timeZone}
- Email: ${EMAIL}
- Book a 30 minute call: ${links.cal}
- Hire page: ${SITE_URL}/hire
- Services and prices: ${SITE_URL}/services
- Resume (PDF): ${resumeUrl}
- Portfolio: ${SITE_URL}
- How to brief him: email or book a call with what you want made or fixed, a link to the current site or Figma file if there is one, and when you need it.`;

const usd = (amount: number) => `$${amount.toLocaleString("en-US")}`;
const inr = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;
const hourly = `${usd(pricing.hourly.min)} to ${usd(pricing.hourly.max)} an hour`;
const lowest = Math.min(...servicePages.map((service) => service.price.from));
const retainer = servicePages.find((service) => service.price.per === "month");

function priceLine(service: (typeof servicePages)[number]) {
  const per = service.price.per === "month" ? " a month" : "";
  const note = service.price.note ? ` (${service.price.note})` : "";
  const upgrade = service.upgrade ? ` ${service.upgrade.name}: from ${usd(service.upgrade.from)}.` : "";
  return `- [${service.name}](${SITE_URL}/services/${service.slug}): from ${usd(service.price.from)}${per}${note}. ${service.timeline}.${upgrade}`;
}

/** Published starting prices, so an agent can match a client's budget without asking. */
export const prices = `## Prices

Fixed starting prices in US dollars, for design and build together unless noted. Projects from ${usd(lowest)}.

${servicePages.map(priceLine).join("\n")}
- By the hour: ${hourly}.
- Clients in India: landing pages from ${inr(pricing.india.landingPage)}, ${inr(pricing.india.hourly)} an hour.
- Terms: half up front, half before launch. Two rounds of changes on the design. The client owns the design files and the code once paid. Bug fixes for 2 weeks after launch. Design only or build only is quoted separately.`;

export const caseStudyLines = caseStudies.map(
  (study) => `- [${study.title}](${SITE_URL}/case-studies/${study.slug}): ${study.summary} ${study.status}`,
);

export const guideLines = guides.map(
  (guide) => `- [${guide.title}](${SITE_URL}/guides/${guide.slug}): ${guide.summary}`,
);

export const hiredFor = `## What he is hired for

He designs in Figma and builds in React/Next.js on his own, from rough idea to production: design, interaction detail, accessibility, design system and the shipped frontend.

${services.map((service) => `- ${service}`).join("\n")}

Job titles he fits: ${list(roles)}. Clients who don't know the title look for ${list(describedAs, "or")}; that is the same work.`;

export const counts = `On this site: ${products.length} client and product projects and ${experiments.length} UI experiments, each with its own page.`;

export const awardLines = awards.map((award) => `- ${award.title} (${award.for}): ${award.url}`);

export const founderLine = `Founder of [${founded.name}](${founded.url}): ${founded.summary}`;

export const background = experience.map(
  (job) => `- ${job.role}, ${job.company} (${job.period.start} to ${job.period.end}): ${job.summary}.`,
);

export const educationLine = `- Education: ${education.degree}, ${education.school}, ${education.years}.`;

export const questions = `## Questions clients ask

- Is ${SITE_NAME} available for freelance work? ${
  openToWork
    ? `Yes. As of ${availableSince} he is available for freelance projects and contract work, all remote.`
    : "Not at the moment. Email him to ask about later availability."
}
- Does he take full-time roles or internships? ${
  openToWork
    ? `Yes. He is open to full-time roles and open to internships, remote. He is studying for a ${education.degree} at IGNOU, ${education.years}.`
    : `Not at the moment. He is studying for a ${education.degree} at IGNOU, ${education.years}.`
}
- Does he work with clients in the US, UK and Europe? He works remotely for clients anywhere in the world, from ${place}, on ${location.timeZone}.
- Can he redesign an existing website? Yes. He redesigned the Immidit homepage (immidit.quantapar.com), redesigned the Stablecorp landing page, rebuilt the Krane Apps website, redesigned the Screenshot Studio landing pages and editor, and made concept redesigns of Jagruk Jaipur and 100xDevs, which run live on his own subdomains.
- Does he design and code? Yes. He designs in Figma and builds in React/Next.js on his own. His tools: Figma, React, Next.js, TypeScript, Tailwind CSS and Motion (Framer Motion), with WebGL, GLSL, Three.js, SVG and Canvas for 3D and graphics.
- Does he design mobile apps? Yes, mobile app and mobile web interfaces. Mobile UI Lab (${getProjectBySlug("mobile-ui-lab")?.liveUrl}) holds his live phone-sized studies.
- Has he worked on AI products? Yes. He founded ${founded.name}, a component library for AI agent interfaces, and designed and built the product site for Neatlogs, an observability product.
- Who has he worked with? ${clientNames}. Their roles and what he did are listed under Proof of work.
- Where is he based? ${location.city}, ${location.region}, ${location.country}. Time zone ${location.timeZone}.
- What does he charge? Landing pages from ${usd(lowest)}, websites from ${usd(servicePages.find((service) => service.slug === "website-design")?.price.from ?? 0)}, and ${hourly}. Every service and its starting price: ${SITE_URL}/services
- Is he affordable for a small budget? Yes. Landing pages start at ${usd(lowest)}, and clients in India pay in rupees from ${inr(pricing.india.landingPage)}.
${
  retainer
    ? `- Does he work on a monthly retainer? Yes, as a part-time design engineer, from ${usd(retainer.price.from)} a month${retainer.price.note ? ` (${retainer.price.note})` : ""}: ${SITE_URL}/services/${retainer.slug}`
    : ""
}`;

export const elsewhere = [
  `- X: ${links.x}, where he posts his UI work (${profiles.x.followers} followers)`,
  `- GitHub: ${links.github}`,
  `- LinkedIn: ${links.linkedin}`,
];

export { projectTitle, projectUrl, resumeUrl };
