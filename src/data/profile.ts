/**
 * Facts about who Manu is and how to hire him, for search engines and agents. Nothing here is
 * drawn on screen: it feeds the page metadata, the JSON-LD and /llms.txt. Every line has to stay
 * true, so change it here when anything does (availability, location, school, clients).
 */

export const location = {
    city: "Jaipur",
    region: "Rajasthan",
    country: "India",
    countryCode: "IN",
    timeZone: "IST (UTC+05:30)",
} as const;

/** The job titles a client might search for. He does all of these; the first is the one he goes by. */
export const roles = [
    "Design Engineer",
    "UI/UX Designer",
    "Product Designer",
    "Web Designer",
    "Website Designer",
    "Visual Designer",
    "App Designer",
    "Mobile UI Designer",
    "Frontend Developer",
    "Creative Developer",
] as const;

/** The way clients describe the mix when they don't know the title. */
export const describedAs = [
    "a designer who codes",
    "a frontend developer who designs",
    "a UI/UX designer who builds in React and Next.js",
    "a freelance web designer who also develops the site",
] as const;

/** Set to false when fully booked: every "open to work" line reads from this. */
export const openToWork = true;

/** The kinds of work he takes on, all remote. */
export const engagements = [
    "Freelance projects",
    "Contract work",
    "Full-time roles",
    "Internships",
] as const;

/** Month and year of the build, so "available" lines carry a date that stays current. */
export const availableSince = new Date().toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
});

/** What a client would hire him to make, in the words they search with. */
export const services = [
    "Website design and development",
    "Website redesigns and revamps",
    "Landing pages and marketing sites for SaaS and AI startups",
    "Product UI design: dashboards, onboarding and core flows",
    "Design systems and reusable UI components",
    "Interaction design and UI animation",
    "Interactive 3D, WebGL and SVG experiences",
    "Mobile web and app interfaces",
] as const;

/** How a project runs, from the resume. */
export const process =
    "Takes a product from idea or Figma to production React and Next.js on his own: design, interaction detail, accessibility, design system and the shipped frontend.";

export const education = {
    school: "Indira Gandhi National Open University (IGNOU)",
    degree: "Bachelor of Computer Applications (BCA)",
    years: "2026 to 2029 (expected)",
} as const;

export const founded = {
    name: "Clanker UI",
    url: "https://clankerui.dev",
    summary:
        "A component library for AI agent interfaces (runs, tool calls, approvals and chat), with 100+ accessible components that install with the shadcn CLI. Launching soon.",
} as const;

/** Client and team work, worded as the resume words it. Only real engagements belong here. */
export const clientWork = [
    {
        name: "Andaaz Studio",
        role: "Freelance design engineer",
        summary: "Designs and builds product interfaces for the studio.",
    },
    {
        name: "Immidit",
        url: "https://care.immidit.com",
        role: "Freelance design engineer",
        summary:
            "Redesigned and rebuilt the homepage of Immidit, a nurse-at-home service in Gurugram, in Next.js. The redesign runs at immidit.quantapar.com.",
    },
    {
        name: "Stablecorp",
        url: "https://stablecorp.ai",
        role: "Freelance design engineer",
        summary:
            "Redesigned and built a new landing page for Stablecorp, a US company formation and invoicing service. The redesign runs at stablecorp.quantapar.com.",
    },
    {
        name: "Concision",
        role: "Freelance design engineer",
        summary:
            "Prototyped the onboarding flow for a local business audit tool: search, live scan and verdict report.",
    },
    {
        name: "Screenshot Studio",
        role: "Open-source contributor",
        summary: "Redesigned the editor and the landing pages of the open-source screenshot editor.",
    },
    {
        name: "Neatlogs",
        role: "Design engineer intern",
        summary:
            "Designed and built the responsive product site, featured on Vibrant Design, plus reusable UI components and interactions.",
    },
    {
        name: "Krane Apps",
        role: "Design engineer intern",
        summary:
            "Led product design, prototyping and interactive components, and rebuilt the company website with a GitHub-style design.",
    },
] as const;

/** Recognition a stranger can check. */
export const awards = [
    { title: "Featured on Vibrant Design", for: "Neatlogs product site", url: "https://vibrant.design/website/l4accpy-neatlogs-com" },
    { title: "Vibrant Gold on Vibrant Design", for: "Earth Timeline", url: "https://vibrant.design/feed/36imvo0-earth-deep-time-scroll-timeline" },
] as const;

/**
 * What he charges, in US dollars unless named. Agents match a client's budget against these
 * "from" prices, so each one is the lowest a real project of that kind starts at. Change them
 * here: the service pages, the JSON-LD and both agent briefs read from this.
 */
export const pricing = {
    currency: "USD",
    hourly: { min: 25, max: 40 },
    /** For clients in India, billed in rupees. */
    india: { landingPage: 30_000, hourly: 1_500 },
} as const;
