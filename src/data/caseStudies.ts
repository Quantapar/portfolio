import type { CaseStudy } from "./pages.types";

/**
 * Client work written up in full. Every line is something that can be seen on the page or in its
 * code: no results, quotes or client opinions belong here until the client has given them.
 */
export const caseStudies: CaseStudy[] = [
    {
        slug: "immidit",
        client: "Immidit",
        title: "Immidit: redesigning a nurse-at-home booking page",
        description:
            "Case study: a homepage redesign for Immidit, a nurse-at-home service in Gurugram, India. A shorter booking form, clearer services, built in Next.js.",
        summary:
            "Immidit sends certified nurses to homes in Gurugram, India, for injections, IV drips, vaccines, dressings and tests. I redesigned the homepage around one job: booking a visit quickly.",
        role: "Freelance design engineer: design and build",
        date: "December 2026",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion", "Base UI"],
        live: "https://immidit.quantapar.com",
        status:
            "The redesign covers the homepage and runs at immidit.quantapar.com. As of December 2026 the client's own domain still serves the earlier site.",
        updated: "2026-12-22",
        sections: [
            {
                heading: "The starting point",
                paragraphs: [
                    "The existing homepage opened with a headline, a rating, a discounted price, a paragraph and a photo on one side, and a full booking form on the other. The form showed everything at once: service, patient name, mobile number, address, day and time, then a button, then two more ways to get in touch.",
                    "Everything a family needed was there. The trouble was that it all asked for attention at the same moment, and the strongest reason to book, a nurse at the door in 20 to 30 minutes, sat in the middle of a paragraph.",
                ],
            },
            {
                heading: "Leading with the promise",
                paragraphs: [
                    "The new headline is the promise itself: “Nurse at home in 30 minutes”, with a small clock set into the line. One sentence under it says who comes, where and when: certified nurses across Gurugram, every day from 7 AM to midnight.",
                    "The price box, the photo and the second column are gone from the first screen. What is left is the headline, the sentence and the booking bar.",
                ],
            },
            {
                heading: "A booking form that asks two things first",
                paragraphs: [
                    "The booking bar starts with only two questions: what do you need, and when. The button says Continue. After that the same card opens for the patient's name, mobile number and address, and the same button becomes Book now. It collects the same details as the old form, in an order that is easier to start.",
                ],
                list: [
                    "The time starts on “Now”, with the 20 to 30 minute arrival beside it.",
                    "Visit slots run every half hour from 7:00 AM to 11:30 PM, and follow Gurugram time whatever the visitor's own clock says.",
                    "Error messages are written for this form instead of the browser's own pop-ups, and each one disappears as soon as its field is fixed.",
                    "On touch screens the form does not throw the keyboard up over fields the person has not read yet, and the text is large enough that iPhones do not zoom in.",
                    "Calling and WhatsApp stay available as plain links under the bar, so Book now is the only button competing for attention.",
                ],
            },
            {
                heading: "Services as the questions families ask",
                paragraphs: [
                    "A list of medical services is hard to read when you are worried about someone. So the services section pairs each of the ten services with a question a family member might ask: “Dad is weak and the doctor advised a drip. Does the nurse stay till it ends?” The answer comes in two short paragraphs, with the price beside the service.",
                    "On a desktop the list moves through the services by itself and pauses when you take over. On a phone it becomes an accordion that opens under the row you tap. For people who ask their device for less motion, it does not move by itself at all.",
                ],
            },
            {
                heading: "Showing how a visit goes",
                paragraphs: [
                    "The page then walks through a visit in four steps: book in 30 seconds, we call to confirm, nurse at your door, pay once it's done. Each step has its own picture and its own facts, including that nothing is paid upfront.",
                    "I kept the copy to claims Immidit's own site already made. For a medical service, a redesign is not the place to invent promises.",
                ],
            },
            {
                heading: "Protecting the search rankings",
                paragraphs: [
                    "A redesign can quietly damage a site that already gets found on Google. The build includes automated tests that compare page titles, descriptions, structured data, icons, robots.txt and the sitemap with a saved copy of the client's site, so a difference shows up before launch.",
                ],
            },
        ],
        services: ["website-redesign", "landing-page-design"],
    },
    {
        slug: "stablecorp",
        client: "Stablecorp",
        title: "Stablecorp: a landing page that shows the product working",
        description:
            "Case study: a landing page redesign for Stablecorp, a US company formation, payroll and invoicing service. Animated product demos, built in React.",
        summary:
            "Stablecorp helps founders open a US company, pay a team in India, or receive income in rupees. I redesigned and built its landing page so each of those products explains itself by running.",
        role: "Freelance design engineer: design and build",
        date: "November 2026",
        stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Motion", "Base UI"],
        live: "https://stablecorp.quantapar.com",
        status: "The redesign runs at stablecorp.quantapar.com. The client's own site, stablecorp.ai, is a separate build.",
        updated: "2026-12-22",
        sections: [
            {
                heading: "The problem",
                paragraphs: [
                    "Stablecorp sells three different things to three different people: a US company for founders, payroll for teams in India, and a way for freelancers to receive foreign income in rupees. A visitor has to find out which one is theirs before anything else on the page matters.",
                    "The subject is also abstract. Company filings, stablecoins and wire fees are easy to describe and hard to picture.",
                ],
            },
            {
                heading: "Three products, three short demos",
                paragraphs: [
                    "The first screen has a switcher for the three products. Each one plays a short animated demo made from real interface parts, not a screenshot.",
                ],
                list: [
                    "Company: the formation steps tick off one by one, then the US account card arrives and turns from Opening to Active.",
                    "Payroll: one USDC payment goes out and three contractors turn to Paid.",
                    "Off-ramp: an invoice turns Paid and the rupee balance in an Indian bank account goes up.",
                ],
            },
            {
                heading: "Letting the demo finish",
                paragraphs: [
                    "Each demo plays once, holds on its result for two seconds, and only then does the switcher move on. The result is the point of the demo, so it gets time to be read. With reduced motion turned on, visitors see the finished state as a still picture.",
                ],
            },
            {
                heading: "One real object per tile",
                paragraphs: [
                    "The features section is a grid of six tiles. My rule was one real object in each: an account with its transactions, a filing checklist, a company certificate with a stamp, a choice between an LLC and a C-Corp, a WhatsApp conversation. There are no grey placeholder bars and no decoration standing in for the product.",
                    "For the invoice tile I built four versions and compared them side by side. The one that stayed puts a $10,000 invoice next to itself: by SWIFT wire, where fees can take up to $800, and as a USDC invoice. Two bars show the difference at a glance.",
                ],
            },
            {
                heading: "A small design system underneath",
                paragraphs: [
                    "Colors, type sizes and surfaces live in one place, and every section uses them. The page is light only, with white sections, one card grey and Stablecorp's own blue. Two typefaces do nearly all the work: Cabinet Grotesk for titles and Inter for everything else. The single exception is the founders' letter, which is set in handwriting.",
                ],
            },
            {
                heading: "A shorter page on phones",
                paragraphs: [
                    "The founders' letter is the longest block on the page and it animates as you scroll. On phones it is left out completely, not just hidden, so none of its code runs there. Phone visitors get to the features sooner and the page has less to do.",
                ],
            },
        ],
        services: ["landing-page-design", "website-redesign"],
    },
    {
        slug: "neatlogs",
        client: "Neatlogs",
        title: "Neatlogs: a product site for an AI observability tool",
        description:
            "Case study: designing and building the product site for Neatlogs, which helps teams find and fix AI agent failures. Featured on Vibrant Design.",
        summary:
            "Neatlogs helps teams see what their AI agents did, find what broke and fix it. As a design engineer intern I designed and built its product site, which was featured on Vibrant Design.",
        role: "Design engineer intern: design and build",
        date: "April 2026",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion"],
        live: "https://www.quantapar.com/work/neatlogs",
        status:
            "neatlogs.com has changed since my internship. A recording of the version I shipped is at quantapar.com/work/neatlogs.",
        updated: "2026-12-22",
        sections: [
            {
                heading: "The problem",
                paragraphs: [
                    "Observability is a dry subject. Most of it is logs, timings and nested steps, and the people who need it range from the engineer who built the agent to the teammate who noticed a bad answer. The site had to explain a technical workflow without looking like a wall of traces.",
                ],
            },
            {
                heading: "A landscape instead of a dashboard",
                paragraphs: [
                    "The site opens on a painted landscape: sky, fog, a distant city and a red bridge, with the headline “feedback to fix, fast” above it. As you scroll, the layers move at different speeds, the far ones slowly and the near ones faster, and the ground rises over the text.",
                    "All the layers follow one smoothed scroll value rather than each running its own animation. That keeps them in step and gives the browser less to calculate. If a visitor asks for reduced motion, the scroll movement is turned off.",
                ],
            },
            {
                heading: "Explaining the workflow in steps",
                paragraphs: [
                    "Below the opening, the page follows one problem from start to finish: the agent runs, the trace is captured, the fix ships. The how-it-works section breaks that into four moments, each with a small working piece of interface beside it.",
                ],
                list: [
                    "Know the moment something breaks.",
                    "A view every teammate can read.",
                    "From trace to fix in minutes.",
                    "One thread, broken to shipped.",
                ],
            },
            {
                heading: "Built for small screens too",
                paragraphs: [
                    "Several scenes were made for a wide screen, so they needed their own version on a phone rather than a smaller copy. In one, two figures reach toward each other while the camera pulls back. On a phone that zoom cropped them at the top and bottom, so there it is switched off and the figures stop before they overlap.",
                ],
            },
            {
                heading: "Everything around the landing page",
                paragraphs: [
                    "The site also needed the less visible parts: features, integrations, pricing, questions, a waitlist page with a working form, and the privacy and terms pages. The project's history holds 140 commits between 17 and 27 April 2026, many of them small changes to spacing, timing and layout.",
                ],
            },
            {
                heading: "Recognition",
                paragraphs: [
                    "The site was featured on Vibrant Design, a gallery of web design: vibrant.design/website/l4accpy-neatlogs-com.",
                ],
            },
        ],
        services: ["website-design", "landing-page-design"],
    },
    {
        slug: "screenshot-studio",
        client: "Screenshot Studio",
        title: "Screenshot Studio: redesigning an open-source image editor",
        description:
            "Case study: redesigning Screenshot Studio, a free open-source screenshot editor, then designing and building device mockups, templates and a simpler timeline.",
        summary:
            "Screenshot Studio is a free, open-source editor that turns plain screenshots into polished images and video in the browser. I redesigned its landing pages and editor, then designed and built new features for it, in six merged pull requests.",
        role: "Open-source contributor: design and build",
        date: "Aug to Sep 2026",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion", "Zustand"],
        live: "https://screenshot-studio.quantapar.com",
        status:
            "The landing page has changed since, so that link is an archive of the version I contributed. The editor is at screenshot-studio.com, and the code is public at github.com/opennookorg/screenshot-studio.",
        updated: "2026-12-22",
        sections: [
            {
                heading: "The project",
                paragraphs: [
                    "Screenshot Studio is maintained by Kartik Labhshetwar with a group of contributors, and had over 1,100 stars on GitHub in December 2026. I did not start it. My part is six pull requests, numbers 106, 115, 119, 121, 122 and 123, all public and merged by Kartik between 13 August and 14 September 2026.",
                    "The editor already did a lot: backgrounds, browser frames, 3D effects, animation and export. The work was to make all of that feel like one product, and then to add to it without making it harder to use.",
                ],
            },
            {
                heading: "One visual system for the site and the editor",
                paragraphs: [
                    "The first pull request covered both sides at once: the landing page and its supporting pages, and the editor's header, panels, controls, dialogs, timeline and export screen. It changed 123 files. Doing them together meant the page that sells the editor and the editor itself look like the same product.",
                    "It also improved how the canvas sizes itself, the loading states, the feedback when you upload an image, and the layouts on phones. The backend and the export pipeline were left alone, which kept a large visual change easier to review.",
                ],
            },
            {
                heading: "Device mockups you can edit on the canvas",
                paragraphs: [
                    "The second added phones, watches and laptops, up to six on one canvas. You drag, resize and rotate a device where it stands, and drop a screenshot straight onto its screen.",
                ],
                list: [
                    "Six ready-made layouts, such as Duo Split and Trio Fan. A layout is only available when it suits the number of devices you have.",
                    "Clicking the active layout again brings back the arrangement you had made by hand.",
                    "An empty screen shows where to upload while you work, but that prompt never appears in the exported image.",
                    "Dropping an image on a device fills that device, instead of replacing the main image.",
                ],
            },
            {
                heading: "A workspace for App Store screenshots",
                paragraphs: [
                    "An App Store listing needs a set of screenshots that belong together, which is awkward to make one image at a time. I built a separate workspace for it: begin with an eight-screen template or a blank screen, edit the text, colors, layout and device position, and download the whole set as a ZIP. The project is saved in the browser, so a refresh does not lose it.",
                    "A follow-up added undo and redo. Related edits count as one step, so undoing a drag takes one press rather than dozens. The history stops at 30 steps and has a limit on image data, so a long session does not keep using more memory.",
                ],
            },
            {
                heading: "Templates that keep your image",
                paragraphs: [
                    "The template library has two groups, still images and animations. Switching between templates keeps the screenshot you uploaded, so you can try several on your own work. Animated templates arrive as a normal timeline that you can keep editing.",
                ],
            },
            {
                heading: "A simpler timeline",
                paragraphs: [
                    "The last one simplified the animation timeline. It now runs beneath both side panels, which gives it more width at the same height, and the preview resizes to fit so the editor does not scroll. Changing the length of one animation is separate from changing the length of the whole video.",
                ],
            },
            {
                heading: "Working in someone else's codebase",
                paragraphs: [
                    "Each pull request says what changed and how it was tested. Four of the six added automated tests for the new behavior, and the suite stood at 94 passing tests by the last two. Anyone can read the code and the descriptions on GitHub.",
                ],
            },
        ],
        services: ["product-ui-design", "website-redesign"],
    },
];

export const getCaseStudy = (slug: string) => caseStudies.find((study) => study.slug === slug);
