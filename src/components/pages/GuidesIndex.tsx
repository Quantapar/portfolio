import { guides } from "../../data/guides";
import { Crumbs, PageHeader, Text } from "./blocks";

export function GuidesIndex() {
  return (
    <main>
      <article className="flex flex-col gap-6">
        <Crumbs items={[{ label: "Home", href: "/" }, { label: "Guides" }]} />

        <PageHeader title="Guides for hiring a designer" />

        <Text>
          What I would want to know before hiring a web designer, UI/UX designer or design engineer: what it
          costs, what to check, and which kind of hire fits.
        </Text>

        <ul className="flex flex-col gap-6">
          {guides.map((guide) => (
            <li key={guide.slug} className="flex flex-col gap-1">
              <a href={`/guides/${guide.slug}`} className="link-inline self-start">
                {guide.title}
              </a>
              <span className="text-pretty text-foreground/65">{guide.summary}</span>
            </li>
          ))}
        </ul>
      </article>
    </main>
  );
}
