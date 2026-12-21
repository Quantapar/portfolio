import type { Guide } from "../../data/pages.types";
import { getService } from "../../data/services";
import { SITE_NAME } from "../../data/site";
import { priceLabel } from "../../lib/prices";
import { Crumbs, Lines, PageHeader, Questions, Section, StartProject, Text } from "./blocks";

const dateFormat = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

export function GuideView({ guide }: { guide: Guide }) {
  const services = guide.services.flatMap((slug) => getService(slug) ?? []);

  return (
    <main>
      <article className="flex flex-col gap-6">
        <Crumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Guides", href: "/guides" },
            { label: guide.title },
          ]}
        />

        <PageHeader title={guide.title} meta={dateFormat.format(new Date(guide.updated))} />

        <Text>{guide.summary}</Text>
        <p className="font-mono text-xs text-foreground/60">By {SITE_NAME}, design engineer</p>

        {guide.sections.map((section) => (
          <Section key={section.heading} title={section.heading}>
            {section.paragraphs.map((paragraph) => (
              <Text key={paragraph}>{paragraph}</Text>
            ))}
            {section.list ? <Lines items={section.list} /> : null}
          </Section>
        ))}

        {guide.faq?.length ? (
          <Section title="Questions">
            <Questions items={guide.faq} />
          </Section>
        ) : null}

        {services.length > 0 ? (
          <Section title="If you want me to do it">
            <ul className="flex flex-col gap-2">
              {services.map((service) => (
                <li key={service.slug} className="text-pretty text-foreground/65">
                  <a href={`/services/${service.slug}`} className="link-inline">
                    {service.name}
                  </a>
                  : {priceLabel(service.price).toLowerCase()}.
                </li>
              ))}
            </ul>
          </Section>
        ) : null}

        <StartProject />
      </article>
    </main>
  );
}
