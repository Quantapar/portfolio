import { pricing } from "../../data/profile";
import { services } from "../../data/services";
import { formatInr, hourlyLabel, priceLabel } from "../../lib/prices";
import { Crumbs, PageHeader, Section, StartProject, Text } from "./blocks";

export function ServicesIndex() {
  return (
    <main>
      <article className="flex flex-col gap-6">
        <Crumbs items={[{ label: "Home", href: "/" }, { label: "Services" }]} />

        <PageHeader title="Services and prices" />

        <Text>
          I design websites and product interfaces in Figma and build them myself in React and Next.js, from
          Jaipur, India, for clients anywhere. Every service has a starting price, so you know where a project
          begins before we talk.
        </Text>

        <ul className="flex flex-col gap-6">
          {services.map((service) => (
            <li key={service.slug} className="flex flex-col gap-1">
              <span className="flex items-baseline justify-between gap-4">
                <a href={`/services/${service.slug}`} className="link-inline min-w-0">
                  {service.name}
                </a>
                <span className="shrink-0 font-mono text-xs text-foreground/60">{priceLabel(service.price, { short: true })}</span>
              </span>
              <span className="text-pretty text-foreground/65">
                {service.summary}
              </span>
            </li>
          ))}
        </ul>

        <Section title="By the hour">
          <Text>
            Smaller jobs and fixes: {hourlyLabel}. For clients in India, {formatInr(pricing.india.hourly)} an
            hour and landing pages from {formatInr(pricing.india.landingPage)}.
          </Text>
        </Section>

        <StartProject />
      </article>
    </main>
  );
}
