import type { Service } from "../../data/pages.types";
import { pricing } from "../../data/profile";
import { getProjectBySlug } from "../../data/projects";
import { guides } from "../../data/guides";
import { projectTitle } from "../../lib/structuredData";
import { formatInr, hourlyLabel, priceLabel } from "../../lib/prices";
import { Crumbs, Lines, PageHeader, Questions, Section, StartProject, Steps, Text } from "./blocks";

export function ServiceView({ service }: { service: Service }) {
  const work = service.work.flatMap((slug) => getProjectBySlug(slug) ?? []);
  const reading = guides.filter((guide) => guide.services.includes(service.slug));

  return (
    <main>
      <article className="flex flex-col gap-6">
        <Crumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: service.name },
          ]}
        />

        <PageHeader title={service.name} meta={priceLabel(service.price, { short: true })} />

        <Text>{service.summary}</Text>
        {service.intro.map((paragraph) => (
          <Text key={paragraph}>{paragraph}</Text>
        ))}

        <Section title="Price and time">
          <Lines
            items={[
              `${service.name}: ${priceLabel(service.price).toLowerCase()}. ${service.timeline}.`,
              ...(service.upgrade ? [`${service.upgrade.name}: ${priceLabel(service.upgrade).toLowerCase()}.`] : []),
              ...(service.slug === "landing-page-design"
                ? [`For clients in India: from ${formatInr(pricing.india.landingPage)}.`]
                : []),
              `Smaller jobs by the hour: ${hourlyLabel}.`,
            ]}
          />
        </Section>

        <Section title="Who it is for">
          <Lines items={service.forWho} />
        </Section>

        <Section title="What you get">
          <Lines items={service.includes} />
        </Section>

        <Section title="How it runs">
          <Steps items={service.steps} />
        </Section>

        {work.length > 0 ? (
          <Section title="Work like this">
            <ul className="flex flex-col gap-2">
              {work.map((project) => (
                <li key={project.slug} className="text-pretty text-foreground/65">
                  <a href={`/work/${project.slug}`} className="link-inline">
                    {projectTitle(project)}
                  </a>
                  : {project.summary}
                </li>
              ))}
            </ul>
          </Section>
        ) : null}

        <Section title="Questions">
          <Questions items={service.faq} />
        </Section>

        {reading.length > 0 ? (
          <Section title="Further reading">
            <ul className="flex flex-col gap-2">
              {reading.map((guide) => (
                <li key={guide.slug}>
                  <a href={`/guides/${guide.slug}`} className="link-inline">
                    {guide.title}
                  </a>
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
