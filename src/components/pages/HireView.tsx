import { caseStudies } from "../../data/caseStudies";
import { getProjectBySlug } from "../../data/projects";
import {
  availableSince,
  awards,
  clientWork,
  education,
  engagements,
  founded,
  location,
  openToWork,
  pricing,
  roles,
} from "../../data/profile";
import { services } from "../../data/services";
import { links, SITE_NAME } from "../../data/site";
import { formatInr, formatUsd, hourlyLabel, priceLabel } from "../../lib/prices";
import { Crumbs, Lines, PageHeader, Section, StartProject, Text } from "./blocks";

const listFormat = new Intl.ListFormat("en", { type: "conjunction" });

/** "Product Designer" as "product designer", leaving "UI/UX" as it is. */
const lowerWords = (role: string) => role.replace(/\b[A-Z][a-z]+\b/g, (word) => word.toLowerCase());

/** The client or team work that has its own page here. */
const CLIENT_PAGES: Record<string, string> = {
  "Screenshot Studio": "screenshot-studio",
  "Krane Apps": "krane-apps-revamp",
};

const projects = services.filter((service) => service.price.per !== "month");
const retainer = services.find((service) => service.price.per === "month");
const lowest = Math.min(...projects.map((service) => service.price.from));

export function HireView() {
  return (
    <main>
      <article className="flex flex-col gap-6">
        <Crumbs items={[{ label: "Home", href: "/" }, { label: "Hire" }]} />

        <PageHeader title={`Hire ${SITE_NAME}`} meta={openToWork ? `Available ${availableSince}` : undefined} />

        <Text>
          I am a design engineer in {location.city}, {location.country}: I design interfaces in Figma and build
          them myself in React and Next.js. Clients hire me as a {listFormat.format(roles.slice(0, 5).map(lowerWords))}.
          {openToWork
            ? ` I am open to ${listFormat.format(engagements.map((kind) => kind.toLowerCase()))}, remote, for clients anywhere.`
            : " I am not taking on new work at the moment."}
        </Text>

        <Section title="Ways to work together">
          <Lines
            items={[
              `Freelance projects: a fixed scope and a fixed price, from ${formatUsd(lowest)}.`,
              ...(retainer
                ? [`Monthly retainer: a part-time design engineer for your product, ${priceLabel(retainer.price).toLowerCase()}.`]
                : []),
              `Contract work: by the hour, ${hourlyLabel}, or by the month.`,
              `Full-time roles and internships: remote. I am also studying for a ${education.degree} at ${education.school.split(" (")[0]}, ${education.years}.`,
            ]}
          />
        </Section>

        <Section title="Services and starting prices">
          <ul className="flex flex-col gap-2">
            {services.map((service) => (
              <li key={service.slug} className="text-pretty text-foreground/65">
                <a href={`/services/${service.slug}`} className="link-inline">
                  {service.name}
                </a>
                : {priceLabel(service.price).toLowerCase()}. {service.timeline}.
              </li>
            ))}
          </ul>
          <Text>
            For clients in India: landing pages from {formatInr(pricing.india.landingPage)}, hourly work at{" "}
            {formatInr(pricing.india.hourly)} an hour.
          </Text>
        </Section>

        <Section title="Where I am and when">
          <Text>
            Based in {location.city}, {location.region}, {location.country}, on {location.timeZone}. I work
            remotely with written updates as the work moves, and calls when we need them.
          </Text>
        </Section>

        <Section title="Proof of work">
          <ul className="flex flex-col gap-2">
            {clientWork.map((client) => {
              const slug = CLIENT_PAGES[client.name];
              const project = slug ? getProjectBySlug(slug) : undefined;
              const study = caseStudies.find((item) => item.client === client.name);
              const href = study ? `/case-studies/${study.slug}` : project && `/work/${project.slug}`;
              return (
                <li key={client.name} className="text-pretty text-foreground/65">
                  {href ? (
                    <a href={href} className="link-inline">
                      {client.name}
                    </a>
                  ) : (
                    <span className="font-medium text-foreground">{client.name}</span>
                  )}
                  , {client.role.toLowerCase()}: {client.summary}
                </li>
              );
            })}
          </ul>
          <Lines
            items={[
              ...awards.map((award) => `${award.title} for ${award.for}.`),
              `Founder of ${founded.name}: ${founded.summary}`,
            ]}
          />
          <Text>
            Everything else is on{" "}
            <a href="/work" className="link-inline">
              the work page
            </a>
            , and my{" "}
            <a href={links.resume} className="link-inline">
              resume
            </a>{" "}
            has the details.
          </Text>
        </Section>

        <StartProject />
      </article>
    </main>
  );
}
