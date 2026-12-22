/**
 * The shape of the service pages and the hiring guides. They are written for clients and the
 * agents that answer for them, so every price, project and claim has to be true: prices come
 * from `pricing` in profile.ts or the `price` fields here, and proof only from projects.ts.
 */

export type Price = {
  /** The lowest a project of this kind starts at, in US dollars. */
  from: number;
  /** "month" for a retainer; a fixed project otherwise. */
  per?: "month";
  /** What that price covers, when it needs saying: "about 10 hours a week". */
  note?: string;
};

export type Faq = { question: string; answer: string };

export type Service = {
  slug: string;
  /** What a client would call it: "Landing page design and development". */
  name: string;
  /** The tab and search title, without the site name: it is appended. */
  title: string;
  /** Meta description, at most 160 characters, price and place included. */
  description: string;
  /** One sentence under the heading. */
  summary: string;
  price: Price;
  /** A second, higher tier of the same service, if there is one. */
  upgrade?: Price & { name: string };
  /** Plain words: "About 1 week". */
  timeline: string;
  /** Two or three short paragraphs: the problem and what he does about it. */
  intro: string[];
  /** Who it suits, one line each. */
  forWho: string[];
  /** What the client gets, one line each. */
  includes: string[];
  /** How the project runs, in order. */
  steps: { title: string; body: string }[];
  /** Slugs from projects.ts that show this kind of work. */
  work: string[];
  faq: Faq[];
};

export type GuideSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
};

export type Guide = {
  slug: string;
  /** The question a client types, as the page title. */
  title: string;
  /** Meta description, at most 160 characters. */
  description: string;
  /** One or two sentences that answer the title straight away. */
  summary: string;
  /** ISO date the guide was last checked, "2026-12-21". */
  updated: string;
  sections: GuideSection[];
  /** Service slugs this guide leads to. */
  services: string[];
  faq?: Faq[];
};

export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  /** Meta description, at most 160 characters. */
  description: string;
  /** Who the client is and what he did, in two sentences. */
  summary: string;
  role: string;
  /** Month and year of the work. */
  date: string;
  stack: string[];
  /** Where his version can be seen. */
  live: string;
  /** Which site runs what, so nobody takes the redesign for the client's current site. */
  status: string;
  /** ISO date the page was last checked. */
  updated: string;
  sections: GuideSection[];
  /** Service slugs this kind of work belongs to. */
  services: string[];
};
