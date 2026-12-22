import type { CaseStudy } from "../../data/pages.types";
import { getService } from "../../data/services";
import { priceLabel } from "../../lib/prices";
import { Crumbs, Lines, PageHeader, Section, StartProject, Text } from "./blocks";

export function CaseStudyView({ study }: { study: CaseStudy }) {
  const services = study.services.flatMap((slug) => getService(slug) ?? []);

  return (
    <main>
      <article className="flex flex-col gap-6">
        <Crumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Case studies", href: "/case-studies" },
            { label: study.client },
          ]}
        />

        <PageHeader title={study.title} meta={study.date} />

        <Text>{study.summary}</Text>
        <Lines items={[`Role: ${study.role}.`, `Built with: ${study.stack.join(", ")}.`]} />
        <Text>
          <a href={study.live} className="link-inline">
            See the work
          </a>
          . {study.status}
        </Text>

        {study.sections.map((section) => (
          <Section key={section.heading} title={section.heading}>
            {section.paragraphs.map((paragraph) => (
              <Text key={paragraph}>{paragraph}</Text>
            ))}
            {section.list ? <Lines items={section.list} /> : null}
          </Section>
        ))}

        <Section title="If you want something like this">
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

        <StartProject />
      </article>
    </main>
  );
}
