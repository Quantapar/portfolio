import type { Guide } from "./pages.types";

/** Hiring guides for founders, written to answer the questions clients ask before they hire a designer. */
export const guides: Guide[] = [
    {
        slug: "website-design-cost",
        title: "How much does a website cost to design and build in 2026?",
        description:
            "What a landing page, multi-page website or design retainer costs in 2026, from advertised freelance prices, and what makes a quote go up or down.",
        summary:
            "Advertised freelance prices in December 2026 put a designed and built one-page landing page at about $350 to $1,700, a multi-page site at about $1,500 to $5,000, and a senior monthly retainer at about $5,000 to $14,000. Page count, custom motion or 3D, whether the build is included and who writes the copy move a quote within those ranges.",
        updated: "2026-12-21",
        sections: [
            {
                heading: "The short answer",
                paragraphs: [
                    "These numbers come from freelancers who publish their prices on Contra, Dribbble, Fiverr, Framer's directory and their own portfolio sites, as listed in December 2026. They are starting prices. A real invoice often lands higher once the scope is written down.",
                    "Most published packages are for sites built in Framer or Webflow, because those freelancers tend to post fixed prices. Custom-coded work is priced less often in public.",
                ],
                list: [
                    "One-page landing page, design and build: about $350 to $1,700 on marketplaces",
                    "Multi-page website, design and build: commonly $1,500 to $5,000",
                    "Monthly retainer with a senior independent designer who codes: about $5,000 to $14,000",
                    "Hourly, where senior freelancers publish a rate: about $50 to $100",
                ],
            },
            {
                heading: "Landing pages",
                paragraphs: [
                    "Many landing page packages sit between $500 and $1,000 and take about a week. A typical package includes a set number of sections, a responsive layout, basic SEO, a contact form and two rounds of revisions.",
                    "Designers who show startup product work often start at $1,000 or more. Some price design and build separately: around $1,000 for the design alone and $1,500 with the build, or $2,000 and $3,000 at the higher end. Customizing a template is cheaper, from about $300 to $400.",
                ],
            },
            {
                heading: "Multi-page websites",
                paragraphs: [
                    "A designed and built multi-page site is most often advertised from $1,500 to $5,000, with timelines of two to four weeks. One listing started at $600 for two to five pages, and the top of what I found was $7,500.",
                    "Design-only quotes for a multi-page site ran from about $2,000 to $3,500. In listings that price both, adding the build costs about half again on top of the design.",
                ],
            },
            {
                heading: "Retainers and hourly work",
                paragraphs: [
                    "Independent designers who also code advertise monthly retainers from about $5,000 to $6,000. One senior listing asked $14,000 a month for two to three days a week, with a three-month minimum. One published offer includes a priority board, weekly updates and the option to pause.",
                    "Senior freelancers who publish an hourly rate ask about $50 to $100. Smaller fixed packages exist too: a design system from $800 and product UI work from $950 on Contra.",
                ],
            },
            {
                heading: "What moves the price",
                paragraphs: [
                    "Two quotes for \"a website\" can differ by ten times because they describe different jobs. These are the things that change the number.",
                ],
                list: [
                    "Pages and unique layouts. Ten pages from one template cost less than five that each need their own design.",
                    "Custom motion, WebGL or 3D. Builder scroll effects are cheap. A hand-built interactive scene takes days.",
                    "Design only, or design and build. A Figma file is the cheaper half of the job.",
                    "Copy. If you bring finished words, the work goes faster. If the designer writes or restructures them, expect to pay for it.",
                    "A CMS, so you can edit a blog, case studies or a changelog yourself.",
                    "Platform. Framer and Webflow are quick to launch. Custom code in React or Next.js means you own the source.",
                    "Revisions and support after launch.",
                ],
            },
            {
                heading: "What I charge",
                paragraphs: [
                    "I'm Manu Sharma, a design engineer in Jaipur, India. My website prices cover the design and the built site in React and Next.js. Here they are as one more data point.",
                    "Each \"from\" price is for a straightforward version of that project. More pages, custom motion or copy work move it up for the reasons above.",
                ],
                list: [
                    "Landing page: from $500, or from $1,000 with custom motion or 3D",
                    "Multi-page website: from $2,000",
                    "Website redesign: from $3,000",
                    "Product UI sprint: from $750",
                    "Design system: from $1,500",
                    "Retainer: from $1,500 a month, for about 10 hours a week",
                    "Hourly: $25 to $40",
                    "Clients in India: landing page from ₹30,000, or ₹1,500 an hour",
                ],
            },
            {
                heading: "How to get an accurate quote",
                paragraphs: [
                    "Send every designer the same short brief, then compare quotes on the same scope. Ask for a fixed price with a written list of what it includes and what it does not.",
                ],
                list: [
                    "What the site must do: sign-ups, demo bookings, sales",
                    "The pages you know you need",
                    "Whether the copy is written",
                    "Two or three sites you like, and what you like about them",
                    "Your deadline and a budget range",
                    "Who will edit the site after launch",
                ],
            },
        ],
        services: [
            "landing-page-design",
            "website-design",
            "website-redesign",
            "product-ui-design",
            "design-system",
            "fractional-design-engineer",
        ],
        faq: [
            {
                question: "How much does a landing page cost?",
                answer: "Advertised freelance prices for a designed and built one-page landing page ran from about $350 to $1,700 in December 2026, with many packages between $500 and $1,000. Manu Sharma's start at $500, or $1,000 with custom motion or 3D.",
            },
            {
                question: "Why is one quote $500 and another $5,000?",
                answer: "They usually describe different jobs. Page count, custom motion, whether the build is included, copywriting, a CMS and the designer's track record all change the price, so compare quotes on the same written scope.",
            },
            {
                question: "How long does it take to design and build a website?",
                answer: "Published timelines put a landing page at about one week and a multi-page site at two to four weeks. Slow feedback or unwritten copy is what usually stretches them.",
            },
            {
                question: "Should I pay a fixed price or hourly?",
                answer: "Pay a fixed price for a defined project like a landing page or a redesign. Pay hourly or a monthly retainer when the work is ongoing and the scope changes week to week.",
            },
            {
                question: "Is it cheaper to hire a web designer in India?",
                answer: "Often, but not always. Several of the lowest published prices came from freelancers in South Asia, while some designers in India advertise $4,000 to $5,000 for a multi-page site. Judge the portfolio first and the price second.",
            },
        ],
    },
    {
        slug: "hire-web-designer-india",
        title: "How to hire a web designer in India",
        description:
            "How to hire a web designer in India: what to check in a portfolio, working across time zones, USD vs INR pricing, red flags and how to write the brief.",
        summary:
            "Look for live sites over mockups, someone who builds what they design, client work you can verify, and clear writing about their process. Plan for async work from IST (UTC+5:30) with a few overlapping hours, agree on currency and payment terms up front, and start from a short written brief.",
        updated: "2026-12-21",
        sections: [
            {
                heading: "Decide what you need built",
                paragraphs: [
                    "Start by deciding who will write the code. If you have frontend developers, a designer who hands over a Figma file may be enough. If you don't, hire someone who designs and builds, or you'll be hiring a second person later.",
                    "Then name the job: a landing page, a multi-page site, a redesign or product screens. Designers price and plan these very differently.",
                ],
            },
            {
                heading: "What to check in a portfolio",
                paragraphs: [
                    "Open the work on your phone as well as your laptop. A portfolio is the cheapest test of how someone builds.",
                    "Concept work is fine practice. It should still be labelled. My own portfolio has both: the Neatlogs product site, which I designed and built during an internship, and Jagruk Jaipur, a concept redesign I made on my own.",
                ],
                list: [
                    "Live sites you can open, over Dribbble shots and mockups",
                    "Proof they built it: a live URL, a code repo or a clear note on their part",
                    "Real clients, with concept projects labelled as concepts",
                    "Write-ups that say what the problem was and what they did about it",
                    "Hover, focus and loading states that work",
                    "Recognition you can check, with a link",
                ],
            },
            {
                heading: "Time zones and remote work",
                paragraphs: [
                    "India runs on IST, UTC+5:30, with no daylight saving. That puts it 9.5 to 10.5 hours ahead of New York, 4.5 to 5.5 hours ahead of London and 3.5 to 4.5 hours ahead of Berlin, depending on the season.",
                    "Remote work with clients in the US, UK and Europe usually runs async. You send feedback at the end of your day, the work moves while you sleep, and a written update or short video is waiting in the morning. A few overlapping hours cover calls: the Indian evening meets the US morning, and the Indian afternoon meets the European morning.",
                    "Ask how progress will be shared before you start: a staging link, a short Loom or a Slack thread. Agree on one weekly call and keep the rest in writing.",
                ],
            },
            {
                heading: "Pricing in USD or INR",
                paragraphs: [
                    "Indian freelancers often quote foreign clients in US dollars and Indian clients in rupees. In listings from December 2026, designers in India advertised landing pages from about $350, with many near $500 to $1,000, and multi-page sites up to about $5,000.",
                    "Agree on currency, payment method and schedule before work starts. A common setup is part up front and the rest at milestones or on delivery. Ask whether the quote includes taxes and platform fees.",
                    "I quote US dollars for clients abroad and rupees for clients in India: a landing page from $500, or from ₹30,000.",
                ],
            },
            {
                heading: "Red flags",
                paragraphs: [
                    "One of these is worth a question. Two or three together are a reason to keep looking.",
                ],
                list: [
                    "A portfolio of mockups from someone who says they build",
                    "Concept work presented as client work",
                    "A price with no written list of what it includes",
                    "Full payment up front on a first project",
                    "Days of silence with no update",
                    "No clear answer on who owns the code and design files",
                    "Promises of many pages in very little time",
                ],
            },
            {
                heading: "Questions to ask",
                paragraphs: [
                    "Ask these on the first call. The answers tell you more than the portfolio does.",
                ],
                list: [
                    "Which of these projects did you design, which did you build, and which were for clients?",
                    "What will you need from me, and by when?",
                    "How often will I see progress, and where?",
                    "How many rounds of revisions are included?",
                    "What will you build it in, and who owns the code and files at the end?",
                    "What happens if something breaks after launch?",
                    "Which of my working hours will overlap with yours?",
                ],
            },
            {
                heading: "How to write a brief",
                paragraphs: [
                    "One page is enough. A designer who gets this can quote in a day, and you can compare quotes on the same scope. Sharing a budget range saves both sides time.",
                ],
                list: [
                    "What the product is and who it is for, in one line",
                    "What the site must get visitors to do",
                    "The pages and sections you know you need",
                    "Whether the copy is written",
                    "Two or three sites you like, and why",
                    "Logo, fonts and colors, if you have them",
                    "Deadline and budget range",
                    "Who will edit the site after launch",
                ],
            },
        ],
        services: ["landing-page-design", "website-design", "website-redesign"],
        faq: [
            {
                question: "How much does a web designer in India charge?",
                answer: "In listings from December 2026, designers in India advertised landing pages from about $350, with many between $500 and $1,000, and multi-page sites up to about $5,000. Manu Sharma charges from $500 or ₹30,000 for a landing page.",
            },
            {
                question: "Can a designer in India work with a team in the US or UK?",
                answer: "Yes. The work mostly runs async with written updates, and calls happen in the few hours that overlap, such as the Indian evening and the US morning.",
            },
            {
                question: "Should I hire through a platform or directly?",
                answer: "Platforms like Contra or Upwork handle payment and show a work history. Hiring directly through a portfolio site avoids platform fees. Either works if scope and payment terms are written down.",
            },
            {
                question: "Do I need a web designer who can code?",
                answer: "If you have no frontend developer, yes. Otherwise you will hire a second person to build the design, and details get lost in the handoff.",
            },
            {
                question: "What should I send a web designer before they quote?",
                answer: "A one-page brief: what the product is, what the site must do, the pages you need, whether copy exists, sites you like, your deadline and a budget range.",
            },
        ],
    },
    {
        slug: "what-is-a-design-engineer",
        title: "What is a design engineer, and when should a startup hire one?",
        description:
            "A design engineer designs interfaces and ships the frontend code. What the role covers, how it differs from a designer and developer, and when to hire one.",
        summary:
            "A design engineer is a designer who writes production frontend code, or a frontend developer with real design skill, who takes an interface from idea to shipped product without a handoff. A startup should hire one when the interface matters and the team is too small for a separate designer and frontend developer.",
        updated: "2026-12-21",
        sections: [
            {
                heading: "What the role means",
                paragraphs: [
                    "A design engineer designs an interface and builds it. They work in Figma and in code, and they settle spacing, states and motion in the browser, where users will see them.",
                    "The title is common at product companies that care about craft. Vercel has written about how the role works there in \"Design engineering at Vercel\" (https://vercel.com/blog/design-engineering-at-vercel). You may also see UI engineer, creative developer or simply a designer who codes.",
                ],
            },
            {
                heading: "What a design engineer does",
                paragraphs: [
                    "Most of the work is the part of the product users touch. A typical week mixes some of these.",
                ],
                list: [
                    "Designs screens and flows, then builds them in React or a similar framework",
                    "Builds and maintains the component library and design system",
                    "Works out hover, focus, loading and empty states",
                    "Adds motion and transitions",
                    "Checks keyboard use, screen readers and contrast",
                    "Prototypes an idea in code to test it before the team commits",
                    "Designs and ships the marketing site and landing pages",
                ],
            },
            {
                heading: "How it differs from a designer and a developer",
                paragraphs: [
                    "With a designer and a developer, the design travels as a Figma file. The developer fills in the states the file didn't show, the designer reviews the build and files tickets, and the loop repeats.",
                    "A design engineer removes that loop. The person who decided how a button should feel is the one who writes it. That saves review rounds, and fewer details get lost.",
                ],
            },
            {
                heading: "When one person beats a handoff",
                paragraphs: [
                    "One person who does both is usually the better hire in these cases.",
                ],
                list: [
                    "You are early and have no design team yet",
                    "You need a marketing site or landing page that looks and moves a certain way",
                    "Your product's feel matters, as in developer tools, AI products and consumer apps",
                    "You are starting a design system from scratch",
                    "You need a working prototype to put in front of users quickly",
                ],
            },
            {
                heading: "When it does not",
                paragraphs: [
                    "A design engineer is a frontend specialist. Some work needs someone else.",
                ],
                list: [
                    "Backend, data and infrastructure work",
                    "Long research programs that need a dedicated researcher",
                    "A large product with many teams, which needs a design team and a frontend team",
                    "Brand identity, logos and print",
                    "Deep native mobile work in Swift or Kotlin, unless they have done it before",
                ],
            },
            {
                heading: "How to tell a real one",
                paragraphs: [
                    "Look for shipped code. Live sites, a GitHub profile and components that work in the browser say more than screenshots. Open their work and use it: tab through it with the keyboard, resize the window, watch what happens while things load.",
                    "Then ask them to walk you through one component, from why it looks the way it does to how it is built. A design engineer can explain both halves. Most of my own work is this kind, from the Neatlogs product site I designed and built as an intern to Clanker UI, a component library for AI agent interfaces that I'm building.",
                ],
            },
            {
                heading: "Hiring one without a full-time role",
                paragraphs: [
                    "You don't need a full-time hire to work with a design engineer. Many work per project, in short sprints or on a fractional retainer.",
                    "I work all three ways: product UI sprints from $750, design systems from $1,500, and a fractional retainer from $1,500 a month for about 10 hours a week.",
                ],
            },
        ],
        services: ["product-ui-design", "design-system", "fractional-design-engineer"],
        faq: [
            {
                question: "Is a design engineer the same as a UI/UX designer?",
                answer: "No. A UI/UX designer may stop at the Figma file. A design engineer also writes the production frontend code for what they design.",
            },
            {
                question: "Is a design engineer a frontend developer?",
                answer: "Partly. A design engineer writes frontend code, and also owns how the interface looks and behaves, which many frontend developers leave to a designer.",
            },
            {
                question: "What tools does a design engineer use?",
                answer: "Usually Figma for design, and a frontend stack such as React, Next.js, TypeScript and Tailwind CSS, with a motion library for animation.",
            },
            {
                question: "When should a startup hire its first design engineer?",
                answer: "When you are about to build the product UI or the marketing site and have no designer yet. One design engineer can cover both until the team grows.",
            },
            {
                question: "Can I hire a design engineer part-time?",
                answer: "Yes. Many work on a fractional retainer for a set number of hours a week. Manu Sharma's starts at $1,500 a month for about 10 hours a week.",
            },
        ],
    },
    {
        slug: "freelance-contract-or-full-time-designer",
        title: "Freelance, contract or full-time: how to hire a UI/UX designer",
        description:
            "Project, retainer, contract, full-time or intern: which way to hire a UI/UX designer suits your startup, how the cost works, and how to trial one first.",
        summary:
            "Hire per project for a defined piece of work like a landing page, on a retainer for steady design work without a full-time hire, on contract to fill a role for a set period, and full-time once design is core to the product every week. Whichever you choose, start with a small paid project.",
        updated: "2026-12-21",
        sections: [
            {
                heading: "The five ways to hire",
                paragraphs: [
                    "Each model suits a different amount of work and a different stage of company.",
                ],
                list: [
                    "Project: a fixed scope at a fixed price, done in weeks",
                    "Retainer: a set number of hours each month, ongoing",
                    "Contract: part-time or full-time for a set term, inside your team",
                    "Full-time: an employee with a salary and benefits",
                    "Intern: a student or early-career designer who learns on the job",
                ],
            },
            {
                heading: "Project work",
                paragraphs: [
                    "A project suits work with a clear end: a launch site, a redesign, onboarding for a new feature. You pay for the result, and the designer carries the risk of estimating it.",
                    "Write the scope down: pages, screens, revisions and what you get at the end. A project is also the easiest way to start with someone new.",
                ],
            },
            {
                heading: "Retainers and fractional designers",
                paragraphs: [
                    "A retainer suits a steady flow of smaller work: new screens each sprint, marketing pages, keeping the design system tidy. You pay a monthly fee for a set number of hours or for a queue of requests.",
                    "Senior independent designers who also code advertised retainers from about $5,000 to $14,000 a month in December 2026. Mine starts at $1,500 a month for about 10 hours a week. Ask what happens to unused hours and whether you can pause.",
                ],
            },
            {
                heading: "Contract roles",
                paragraphs: [
                    "A contract suits a gap with a known end: a big launch, a parental leave, or the months before you know whether the role is permanent. The designer joins your standups and works in your tools.",
                    "You pay an hourly or monthly rate with no benefits. The hourly rate is usually higher than a salaried equivalent, because the contractor covers their own costs. The total is often lower, because you stop paying when the work ends.",
                ],
            },
            {
                heading: "Full-time hires",
                paragraphs: [
                    "Hire full-time when design is core to the product every week and you expect that to last. A full-time designer builds context no outsider can, and can own the direction of the product's design.",
                    "The cost goes beyond salary: benefits, equipment, the time it takes to hire, and the cost of a bad fit. That is why many startups work with a freelancer or contractor first.",
                ],
            },
            {
                heading: "Interns",
                paragraphs: [
                    "An intern suits a team that already has someone senior to review the work. Interns cost less, but they need time and feedback.",
                    "Interns can ship real work with the right support. In my internships at Neatlogs and Krane Apps, I designed and built their websites.",
                ],
            },
            {
                heading: "Trial with a small paid project",
                paragraphs: [
                    "Before a retainer, contract or job offer, pay for one small real piece of work of a week or two. One landing section, a redesign of a single flow or a short UI sprint all work.",
                    "Judge more than the result. Notice the questions they ask, how they share progress, whether they hit the date, and how they take feedback. Then pick the model that fits.",
                    "I take freelance projects, contract work, full-time roles and internships, all remote. A product UI sprint, from $750, makes a good first project.",
                ],
            },
        ],
        services: ["fractional-design-engineer", "product-ui-design", "landing-page-design"],
        faq: [
            {
                question: "Should my first designer be freelance or full-time?",
                answer: "Usually freelance or contract first. It lets you learn how much design work you really have before committing to a salary, and a good freelancer can become a full-time hire.",
            },
            {
                question: "What does a fractional designer cost?",
                answer: "Senior independent designers who also code advertised monthly retainers from about $5,000 to $14,000 in December 2026. Manu Sharma's starts at $1,500 a month for about 10 hours a week.",
            },
            {
                question: "How do I trial a designer before hiring?",
                answer: "Pay for a small real project of one or two weeks, such as a landing section or one product flow. Judge the work and also how they communicate and handle feedback.",
            },
            {
                question: "Is a contract designer cheaper than a full-time one?",
                answer: "Per hour, a contractor usually costs more. In total, a contract often costs less when the need is temporary, because there are no benefits and it ends when the work does.",
            },
            {
                question: "Can an intern be my only designer?",
                answer: "It is risky. Interns do their best work with someone senior reviewing it, so pair one with an experienced designer or design engineer.",
            },
        ],
    },
];

export function getGuide(slug: string) {
    return guides.find((guide) => guide.slug === slug);
}
