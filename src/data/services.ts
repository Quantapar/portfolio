import type { Service } from "./pages.types";
import { EMAIL, links } from "./site";

/**
 * The six services clients hire him for, written for the service pages and the agents that quote
 * them. The prices also appear in the copy, so a price change means editing the words here too.
 */
export const services: Service[] = [
    {
        slug: "landing-page-design",
        name: "Landing page design and development",
        title: "Landing Page Design & Development in India, from $500",
        description:
            "Freelance landing page design and development from India. I design in Figma and build in Next.js, from $500 (₹30,000 in India), in about a week.",
        summary: "I design your landing page in Figma and build it in Next.js, from $500, usually in about a week.",
        price: { from: 500 },
        upgrade: { name: "Landing page with custom motion or 3D", from: 1000 },
        timeline: "About 1 week",
        intro: [
            "A landing page has one job. It tells a visitor what you make and gets them to the next step: sign up, book a call or join the waitlist.",
            "I do the design and the build. I design the page in Figma, then build it myself in Next.js with React, TypeScript, Tailwind CSS and Motion. The page you approve is the page that ships, because the same person makes both.",
            "For Stablecorp, a US company formation and invoicing service, I redesigned and built a new landing page. A standard landing page starts at $500 and takes about a week. A page with custom motion or a 3D piece, built with WebGL or Three.js, starts at $1,000 and takes 1 to 2 weeks. For clients in India, a landing page starts at ₹30,000.",
        ],
        forWho: [
            "SaaS and AI startups launching a product or a new feature",
            "Founders who need a launch or waitlist page soon",
            "Teams with a Figma file and no one to build it",
            "Products that need one strong page before a full website",
        ],
        includes: [
            "Page design in Figma, for desktop and mobile",
            "Built in Next.js with React, TypeScript and Tailwind CSS",
            "Responsive layout for phone, tablet and desktop",
            "Interaction details and animation with Motion",
            "Accessible markup with focus states, labels and alt text",
            "Two rounds of changes on the design",
            "The design files and the code are yours once paid",
            "Bug fixes for 2 weeks after launch",
        ],
        steps: [
            {
                title: "Get in touch",
                body: "Email me or book a 30 minute call. Send what you want made, a link to your current site or Figma, and your deadline.",
            },
            {
                title: "Design",
                body: "Work starts once the first half is paid. I design the page in Figma for desktop and mobile, and you get two rounds of changes.",
            },
            {
                title: "Build",
                body: "I build the approved design in Next.js, with the responsive layout and the motion in place.",
            },
            {
                title: "Launch",
                body: "You pay the second half, the page goes live, and I fix any bugs in it for 2 weeks after launch.",
            },
        ],
        work: ["neatlogs", "screenshot-studio", "100xdevs", "earth-timeline"],
        faq: [
            {
                question: "How much does a landing page cost?",
                answer: "My landing pages start at $500 for design and development, and take about a week. A page with custom motion or 3D starts at $1,000. For clients in India, a landing page starts at ₹30,000.",
            },
            {
                question: "How long does it take to design and build a landing page?",
                answer: "About a week for a standard landing page. A page with custom motion or 3D takes 1 to 2 weeks.",
            },
            {
                question: "Can I hire you for just the design?",
                answer: "Yes. I can design the landing page in Figma only, or build it from your own Figma file. Design only and build only are quoted separately.",
            },
            {
                question: "What do you build landing pages with?",
                answer: "I design in Figma and build in Next.js with React, TypeScript, Tailwind CSS and Motion. For 3D and graphics I use WebGL, Three.js, SVG and Canvas.",
            },
            {
                question: "Do you take clients outside India?",
                answer: "Yes. I'm based in Jaipur, India, and work remotely on IST (UTC+05:30) with clients anywhere, the US and UK included. Prices are in US dollars, from $500 for a landing page.",
            },
            {
                question: "Do I own the landing page code?",
                answer: "Yes. Once the project is paid, the design files and the code are yours.",
            },
            {
                question: "How do we start?",
                answer: `Email me at ${EMAIL} or book a 30 minute call at ${links.cal}. Send what you want made, a link to your current site or Figma, and your deadline.`,
            },
        ],
    },
    {
        slug: "website-design",
        name: "Website design and development",
        title: "Website Design & Development in India, from $2,000",
        description:
            "Freelance website design and development from India. I design up to 8 pages in Figma and build them in Next.js, from $2,000, in 2 to 3 weeks.",
        summary: "I design and build multi-page websites of up to 8 pages in Next.js, from $2,000, in 2 to 3 weeks.",
        price: { from: 2000 },
        timeline: "2 to 3 weeks",
        intro: [
            "When one page isn't enough, you need a site: a home page, feature pages, pricing, about and contact.",
            "I design the whole site in Figma first, so every page shares the same type, spacing and components. Then I build it in Next.js with React, TypeScript and Tailwind CSS. The same person does both, so the site you approve is the site that ships.",
            "A website of up to 8 pages starts at $2,000 and takes 2 to 3 weeks. A larger site is quoted after we talk.",
        ],
        forWho: [
            "Startups that have outgrown a single landing page",
            "Small businesses and studios that need a proper website",
            "Founders who want one person to own the design and the build",
            "Teams with a Figma file and no frontend developer",
        ],
        includes: [
            "Design for up to 8 pages in Figma, for desktop and mobile",
            "Shared components like the navigation, footer, cards and buttons",
            "Built in Next.js (or React) with TypeScript and Tailwind CSS",
            "Responsive layouts for phone, tablet and desktop",
            "Motion and interaction details where they help",
            "Two rounds of changes on the design",
            "The design files and the code are yours once paid",
            "Bug fixes for 2 weeks after launch",
        ],
        steps: [
            {
                title: "Get in touch",
                body: "Email me or book a 30 minute call. Send what you want made, a link to your current site or Figma, and your deadline.",
            },
            {
                title: "Design the home page",
                body: "Work starts once the first half is paid. I design the home page first, so we agree on the look before it spreads to every page.",
            },
            {
                title: "Design the rest",
                body: "I design the remaining pages from the same components. You get two rounds of changes on the design.",
            },
            {
                title: "Build",
                body: "I build the approved site in Next.js, page by page, with the responsive layouts and motion in place.",
            },
            {
                title: "Launch",
                body: "You pay the second half, the site goes live, and I fix any bugs in it for 2 weeks after launch.",
            },
        ],
        work: ["neatlogs", "krane-apps-revamp", "screenshot-studio"],
        faq: [
            {
                question: "How much does a website cost?",
                answer: "A website of up to 8 pages starts at $2,000 for design and development, and takes 2 to 3 weeks. A single landing page starts at $500.",
            },
            {
                question: "How long does it take to design and build a website?",
                answer: "A website of up to 8 pages takes 2 to 3 weeks from the start of design to launch.",
            },
            {
                question: "Can you build my website from a Figma design?",
                answer: "Yes. If you already have a design in Figma, I can build it in Next.js or React. Build only is quoted separately.",
            },
            {
                question: "What will my website be built with?",
                answer: "By default I build websites in Next.js with React, TypeScript and Tailwind CSS. I can also build in plain React.",
            },
            {
                question: "Can I hire you from the US or UK?",
                answer: "Yes. I'm based in Jaipur, India, and work remotely on IST (UTC+05:30) with clients worldwide. Prices are in US dollars, from $2,000 for a website.",
            },
            {
                question: "How do payments work?",
                answer: "Half up front and half before launch. Once the project is paid, the design files and the code are yours.",
            },
            {
                question: "What happens after the website launches?",
                answer: "I fix bugs in what I built for 2 weeks after launch. After that I can help by the hour at $25 to $40, or on a monthly retainer from $1,500.",
            },
            {
                question: "How do we start?",
                answer: `Email me at ${EMAIL} or book a 30 minute call at ${links.cal}. Send what you want made, a link to your current site or Figma, and your deadline.`,
            },
        ],
    },
    {
        slug: "website-redesign",
        name: "Website redesign",
        title: "Website Redesign Freelancer in India, from $3,000",
        description:
            "Freelance website redesign from India. I redesign your current site in Figma and rebuild it in Next.js, from $3,000, in 3 to 4 weeks.",
        summary: "I redesign your current website and rebuild it in Next.js, from $3,000, in 3 to 4 weeks.",
        price: { from: 3000 },
        timeline: "3 to 4 weeks",
        intro: [
            "Your site works, but it looks older than your product. Or it grew one page at a time until nothing matches.",
            "I start from what you have. I go through the current site, keep what works and redesign the rest in Figma. Then I rebuild it in Next.js with React, TypeScript and Tailwind CSS, on one set of components, so new pages match the old ones.",
            "I redesigned and rebuilt the homepage of Immidit, a nurse-at-home service in Gurugram. The redesign runs at immidit.quantapar.com. I also redesigned the editor and the landing pages of Screenshot Studio, an open-source screenshot editor, and gave the Krane Apps website a full UI revamp with a GitHub-style design. A full redesign starts at $3,000 and takes 3 to 4 weeks.",
        ],
        forWho: [
            "Companies whose website looks older than their product",
            "Sites that grew page by page and no longer match",
            "Teams moving an old site over to Next.js",
            "Founders getting ready for a launch",
        ],
        includes: [
            "A review of your current site and what to keep",
            "The redesign in Figma, for desktop and mobile",
            "Rebuilt in Next.js (or React) with TypeScript and Tailwind CSS",
            "One set of shared components, so new pages match",
            "Motion and interaction details",
            "Two rounds of changes on the design",
            "The design files and the code are yours once paid",
            "Bug fixes for 2 weeks after launch",
        ],
        steps: [
            {
                title: "Get in touch",
                body: "Email me or book a 30 minute call. Send a link to your current site, what you want changed, and your deadline.",
            },
            {
                title: "Review",
                body: "Work starts once the first half is paid. I go through your current site and we agree on what stays, what goes and what's new.",
            },
            {
                title: "Redesign",
                body: "I redesign the site in Figma for desktop and mobile. You get two rounds of changes on the design.",
            },
            {
                title: "Rebuild",
                body: "I rebuild the approved design in Next.js, with shared components and the responsive layouts in place.",
            },
            {
                title: "Launch",
                body: "You pay the second half, the new site goes live, and I fix any bugs in it for 2 weeks after launch.",
            },
        ],
        work: ["screenshot-studio", "krane-apps-revamp", "100xdevs", "jagruk-jaipur"],
        faq: [
            {
                question: "How much does a website redesign cost?",
                answer: "A full website redesign starts at $3,000 for the new design and the rebuild in Next.js, and takes 3 to 4 weeks.",
            },
            {
                question: "How long does a website redesign take?",
                answer: "A full redesign takes 3 to 4 weeks, from the review of your current site to launch.",
            },
            {
                question: "Can you redesign my website without rebuilding it?",
                answer: "Yes. I can do the redesign in Figma only and hand it to your developers, or rebuild a design you already have. Design only and build only are quoted separately.",
            },
            {
                question: "Will you keep my current pages and content?",
                answer: "I work from your current pages and content. Before I design anything, we agree on what stays, what goes and what's new.",
            },
            {
                question: "What will the redesigned site be built with?",
                answer: "By default I rebuild sites in Next.js with React, TypeScript and Tailwind CSS. I can also build in plain React.",
            },
            {
                question: "Can you work with clients in the US or UK?",
                answer: "Yes. I'm based in Jaipur, India, and work remotely on IST (UTC+05:30) with clients worldwide. Prices are in US dollars, from $3,000 for a full redesign.",
            },
            {
                question: "How do payments work?",
                answer: "Half up front and half before launch. Once the project is paid, the design files and the code are yours.",
            },
            {
                question: "How do we start?",
                answer: `Email me at ${EMAIL} or book a 30 minute call at ${links.cal}. Send a link to your current site, what you want changed, and your deadline.`,
            },
        ],
    },
    {
        slug: "product-ui-design",
        name: "Product UI design for web and mobile apps",
        title: "Product UI & Mobile App Design in India, from $750",
        description:
            "Freelance UI/UX design for web and mobile apps from India. One flow designed in Figma and built in React if you want, from $750, in 1 to 2 weeks.",
        summary: "I design one flow of your web or mobile app in a 1 to 2 week sprint, in Figma and built in React if you want, from $750.",
        price: { from: 750 },
        timeline: "1 to 2 weeks",
        intro: [
            "Product UI problems usually sit in one flow. Onboarding people drop out of, a dashboard that's hard to read, settings that grew without a plan.",
            "So I work in sprints, one flow at a time. I design the screens in Figma for web or mobile, including the states that get skipped: empty, loading, error and success. If your app is built in React, I can build the flow too. For Concision, I prototyped the onboarding flow of a local business audit tool: search, live scan and verdict report.",
            "A sprint starts at $750 and takes 1 to 2 weeks. For native iOS or Android apps, I design the screens in Figma and your developers build from them.",
        ],
        forWho: [
            "Startups with a web app or dashboard that's hard to use",
            "Mobile app teams that need an app UI designer for one flow",
            "Founders who want the screens designed before they build",
            "React teams that want the flow designed and built",
        ],
        includes: [
            "One flow, such as onboarding, a dashboard, settings or a core task",
            "Screens in Figma for web or mobile",
            "Empty, loading, error and success states",
            "Interaction details, prototyped where it helps",
            "If you want it, the flow built in React with TypeScript and Tailwind CSS",
            "Two rounds of changes on the design",
            "The design files and any code are yours once paid",
        ],
        steps: [
            {
                title: "Get in touch",
                body: "Email me or book a 30 minute call. Send the flow you want fixed, a link to your app or Figma, and your deadline.",
            },
            {
                title: "Pick the flow",
                body: "Work starts once the first half is paid. I go through the flow as it is today and we agree on what the sprint covers.",
            },
            {
                title: "Design",
                body: "I design the screens and their states in Figma. You get two rounds of changes.",
            },
            {
                title: "Hand over or build",
                body: "You get the Figma files for your developers, or I build the flow in React. The second half is paid before it ships.",
            },
        ],
        work: ["screenshot-studio", "mobile-ui-lab", "otp-verify", "wallet-balance"],
        faq: [
            {
                question: "How much does it cost to design an app?",
                answer: "I design one flow of a web or mobile app, like onboarding or a dashboard, as a sprint from $750 that takes 1 to 2 weeks. A whole app is a set of sprints, or a monthly retainer from $1,500.",
            },
            {
                question: "Do you design mobile apps?",
                answer: "Yes. I design iOS and Android app screens in Figma. For a native app your developers build from my files, and for a web app I can build the flow in React.",
            },
            {
                question: "Can you build the UI you design?",
                answer: "Yes, in React or Next.js with TypeScript and Tailwind CSS. A UI design sprint starts at $750, and the build can be part of it.",
            },
            {
                question: "What do I get at the end of a sprint?",
                answer: "The redesigned flow in Figma, with its empty, loading, error and success states, and the React code if I built it. The files and code are yours once paid.",
            },
            {
                question: "Do you charge by the hour?",
                answer: "For small UI fixes, yes: $25 to $40 an hour, or ₹1,500 an hour for clients in India. A full flow is a fixed-price sprint from $750.",
            },
            {
                question: "Can I hire a UI/UX designer from India for my US startup?",
                answer: "Yes. I'm based in Jaipur, India, and work remotely on IST (UTC+05:30) with clients anywhere, the US and UK included. A product UI sprint starts at $750.",
            },
            {
                question: "How do we start?",
                answer: `Email me at ${EMAIL} or book a 30 minute call at ${links.cal}. Send the flow you want fixed, a link to your app or Figma, and your deadline.`,
            },
        ],
    },
    {
        slug: "design-system",
        name: "Design system and React component library",
        title: "Design System & React Components in India, from $1,500",
        description:
            "Freelance design system work from India: tokens and components designed in Figma and built in React, from $1,500, in 2 to 3 weeks.",
        summary: "I set up your design system in Figma and build the matching React component library, from $1,500, in 2 to 3 weeks.",
        price: { from: 1500 },
        timeline: "2 to 3 weeks",
        intro: [
            "When every screen is designed from scratch, the buttons drift, the spacing drifts and each new page takes longer than the last.",
            "I set up the foundations as tokens: color, type, spacing and radius. I design the core components in Figma, then build the same components in React with TypeScript and Tailwind CSS, with keyboard support and focus states. Figma and code end up matching.",
            "I'm also building Clanker UI, a component library for AI agent interfaces with 100+ accessible components that install with the shadcn CLI. It launches soon. A design system starts at $1,500 and takes 2 to 3 weeks.",
        ],
        forWho: [
            "Products whose UI has drifted screen by screen",
            "Teams about to design and build a lot of new screens",
            "React and Next.js teams that want Figma and code to match",
            "Startups that want a component library they own",
        ],
        includes: [
            "Tokens for color, type, spacing and radius",
            "Core components in Figma with their variants and states",
            "The same components built in React with TypeScript and Tailwind CSS",
            "Keyboard support and visible focus states",
            "Two rounds of changes on the design",
            "The design files and the code are yours once paid",
            "Bug fixes in the components for 2 weeks after launch",
        ],
        steps: [
            {
                title: "Get in touch",
                body: "Email me or book a 30 minute call. Send a link to your product or Figma, what keeps breaking, and your deadline.",
            },
            {
                title: "Audit",
                body: "Work starts once the first half is paid. I go through your current screens and list the patterns that repeat.",
            },
            {
                title: "Design",
                body: "I set up the tokens and design the core components in Figma. You get two rounds of changes.",
            },
            {
                title: "Build",
                body: "I build the components in React and hand over the library. The second half is paid before launch, and I fix bugs in it for 2 weeks after.",
            },
        ],
        work: ["neatlogs", "100xdevs", "floating-toolbar", "otp-verify"],
        faq: [
            {
                question: "How much does a design system cost?",
                answer: "A design system starts at $1,500 for tokens and core components in Figma plus the matching React component library, and takes 2 to 3 weeks.",
            },
            {
                question: "Do you build the components in code or only in Figma?",
                answer: "Both, by default: Figma components and a matching React library. Figma only or code only is possible and quoted separately.",
            },
            {
                question: "Can you turn our existing UI into a design system?",
                answer: "Yes. I start from the screens you already have, pull out the patterns that repeat, and turn them into tokens and components.",
            },
            {
                question: "What are the components built with?",
                answer: "React with TypeScript and Tailwind CSS, with Motion for animation where it's needed. They work in React and Next.js apps.",
            },
            {
                question: "Do you work with teams outside India?",
                answer: "Yes. I'm based in Jaipur, India, and work remotely on IST (UTC+05:30) with teams worldwide. Prices are in US dollars, from $1,500 for a design system.",
            },
            {
                question: "Who owns the component library?",
                answer: "You do. Once the project is paid, the Figma files and the code are yours.",
            },
            {
                question: "How do we start?",
                answer: `Email me at ${EMAIL} or book a 30 minute call at ${links.cal}. Send a link to your product or Figma, what you want made, and your deadline.`,
            },
        ],
    },
    {
        slug: "fractional-design-engineer",
        name: "Fractional design engineer (monthly retainer)",
        title: "Fractional Design Engineer in India, from $1,500/month",
        description:
            "Hire a part-time design engineer from India: app UI, marketing site and design system, designed and built in React, from $1,500 a month.",
        summary: "A part-time design engineer for your app UI, marketing site and design system, from $1,500 a month for about 10 hours a week.",
        price: { from: 1500, per: "month", note: "about 10 hours a week" },
        timeline: "Month to month",
        intro: [
            "Some teams aren't ready for a full-time designer but need design every week: a new feature, a page for a launch, a component that keeps getting rebuilt.",
            "On a retainer I work as your part-time design engineer. I design in Figma and build in your React or Next.js codebase, so the work goes from idea to production without a handoff.",
            "It starts at $1,500 a month for about 10 hours a week, and runs month to month.",
        ],
        forWho: [
            "Startups that can't hire a full-time designer yet",
            "Engineering teams with no designer",
            "Founders who ship every week and need design to keep up",
            "Teams that want the app UI and the marketing site from one person",
        ],
        includes: [
            "About 10 hours a week of design and frontend work",
            "App UI: new features, flows and fixes",
            "Marketing site: new pages and updates",
            "Design system: new components and cleanup",
            "Work in Figma and in your React or Next.js code",
            "Month to month",
            "The design files and the code are yours once paid",
        ],
        steps: [
            {
                title: "Get in touch",
                body: "Email me or book a 30 minute call. Send a link to your product, what you need help with, and when you want to start.",
            },
            {
                title: "Set priorities",
                body: "We agree on what matters most for the first month: a feature, a page or the design system.",
            },
            {
                title: "Work through the list",
                body: "I design and build through the list in order, about 10 hours a week, and you see the work as it lands.",
            },
            {
                title: "Review each month",
                body: "At the end of each month we look at what shipped and what's next. The retainer runs month to month.",
            },
        ],
        work: ["neatlogs", "screenshot-studio", "mobile-ui-lab", "100xdevs"],
        faq: [
            {
                question: "What is a fractional design engineer?",
                answer: "A part-time designer who also writes the frontend code. On my retainer I design in Figma and build in React and Next.js for about 10 hours a week, from $1,500 a month.",
            },
            {
                question: "How much does a fractional designer cost?",
                answer: "My retainer starts at $1,500 a month for about 10 hours a week of design and frontend work, month to month.",
            },
            {
                question: "How many hours do I get on the retainer?",
                answer: "About 10 hours a week, from $1,500 a month. More hours are quoted separately.",
            },
            {
                question: "Is there a long contract?",
                answer: "No. The retainer runs month to month.",
            },
            {
                question: "Can you work in our existing codebase?",
                answer: "Yes, if it's React or Next.js. If your team builds everything itself, I can work in Figma only.",
            },
            {
                question: "Do you work with startups in the US and Europe?",
                answer: "Yes. I'm based in Jaipur, India, and work remotely on IST (UTC+05:30) with clients worldwide. The retainer starts at $1,500 a month.",
            },
            {
                question: "Do you charge by the hour?",
                answer: "Yes, for smaller pieces of work: $25 to $40 an hour, or ₹1,500 an hour for clients in India. Ongoing weekly work fits the retainer from $1,500 a month.",
            },
            {
                question: "How do we start?",
                answer: `Email me at ${EMAIL} or book a 30 minute call at ${links.cal}. Send a link to your product, what you need help with, and when you want to start.`,
            },
        ],
    },
];

export function getService(slug: string) {
    return services.find((service) => service.slug === slug);
}
