import { caseStudies } from "../../data/caseStudies";
import { Crumbs, PageHeader, StartProject, Text } from "./blocks";

export function CaseStudiesIndex() {
  return (
    <main>
      <article className="flex flex-col gap-6">
        <Crumbs items={[{ label: "Home", href: "/" }, { label: "Case studies" }]} />
        <PageHeader title="Case studies" />
        <Text>Client, team and open-source projects, with the problem, the decisions and what I built.</Text>
        <ul className="flex flex-col gap-6">
          {caseStudies.map((study) => (
            <li key={study.slug} className="flex flex-col gap-1">
              <h2 className="font-medium">
                <a href={`/case-studies/${study.slug}`} className="link-inline">
                  {study.title}
                </a>
              </h2>
              <p className="text-pretty text-foreground/65">{study.summary}</p>
            </li>
          ))}
        </ul>
        <StartProject />
      </article>
    </main>
  );
}
