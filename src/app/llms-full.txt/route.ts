import { caseStudies } from "../../data/caseStudies";
import { experience } from "../../data/experience";
import { type Project } from "../../data/projects";
import { awards, clientWork, education, founded, location, process as howHeWorks, roles } from "../../data/profile";
import { EMAIL, SITE_NAME } from "../../data/site";
import { services as servicePages } from "../../data/services";
import { SITE_URL } from "../../lib/seo";
import {
  awardLines,
  clientProject,
  counts,
  elsewhere,
  experiments,
  founderLine,
  header,
  hire,
  hiredFor,
  guideLines,
  prices,
  isConceptRedesign,
  ownProducts,
  projectTitle,
  projectUrl,
  questions,
  resumeUrl,
} from "../llms.txt/brief";

function serviceSection(service: (typeof servicePages)[number]) {
  return [
    `### ${service.name}`,
    "",
    `- Page: ${SITE_URL}/services/${service.slug}`,
    `- Summary: ${service.summary}`,
    `- Time: ${service.timeline}`,
    `- For: ${service.forWho.join("; ")}`,
    `- Includes: ${service.includes.join("; ")}`,
    "",
    ...service.faq.map((item) => `Q: ${item.question}\nA: ${item.answer}`),
  ].join("\n");
}

function caseStudySection(study: (typeof caseStudies)[number]) {
  return [
    `### ${study.title}`,
    `- Page: ${SITE_URL}/case-studies/${study.slug}\n- Role: ${study.role}\n- Date: ${study.date}\n- Status: ${study.status}`,
    study.summary,
    ...study.sections.map((section) =>
      [`#### ${section.heading}`, ...section.paragraphs, section.list?.map((item) => `- ${item}`).join("\n")]
        .filter(Boolean)
        .join("\n\n"),
    ),
  ].join("\n\n");
}

/** Written once at build time from the same data the pages show. */
export const dynamic = "force-static";

function absolute(href: string) {
  return href.startsWith("/") ? `${SITE_URL}${href}` : href;
}

/** Every fact and link a project has, one per line. */
function projectDetails(project: Project) {
  const award = awards.find((item) => item.url === project.featureUrl);
  return [
    `- Year: ${project.year}`,
    project.status && `- Status: ${project.status}`,
    `- Summary: ${project.summary}`,
    `- Use case: ${project.useCase}`,
    project.tech?.length && `- Tech: ${project.tech.join(", ")}`,
    award && `- Award: ${award.title}: ${award.url}`,
    project.archiveNote && `- Note: ${project.archiveNote}`,
    `- Page: ${projectUrl(project)}`,
    project.liveUrl && `- Live: ${project.liveUrl}`,
    project.sourceUrl && `- Source: ${project.sourceUrl}`,
    project.contributionUrl && `- Contribution: ${project.contributionUrl}`,
    project.featureUrl && !award && `- Featured: ${project.featureUrl}`,
    project.postUrl && `- Post on X: ${project.postUrl}`,
  ]
    .filter(Boolean)
    .join("\n");
}

function clientSection(client: (typeof clientWork)[number]) {
  const project = clientProject(client.name);
  return [`### ${client.name}`, "", `- Role: ${client.role}`, `- What he did: ${client.summary}`, project && projectDetails(project)]
    .filter(Boolean)
    .join("\n");
}

function productSection(project: Project) {
  const kind = isConceptRedesign(project)
    ? "\n- Kind: concept redesign, made on his own and hosted on his subdomain. Not client work."
    : "";
  return `### ${projectTitle(project)}\n${kind}\n${projectDetails(project)}`;
}

/** Everything agents might want: every project with every link, the experience and the resume. */
export function GET() {
  const body = `${header}

This is the full brief. The short one is at ${SITE_URL}/llms.txt.

${hire}

${prices}

${hiredFor}

## Proof of work

${counts}

Awards:
${awardLines.join("\n")}

${founderLine}

## Client and team work

${clientWork.map(clientSection).join("\n\n")}

## Case studies

${caseStudies.map(caseStudySection).join("\n\n")}

## Products and redesigns

${ownProducts.map(productSection).join("\n\n")}

## UI experiments

Interactive interface studies. Each page runs the piece live.

${experiments.map((project) => `### ${projectTitle(project)}\n\n${projectDetails(project)}`).join("\n\n")}

## Experience

${experience
  .map(
    (job) => `### ${job.role}, ${job.company}

- Period: ${job.period.start} to ${job.period.end}
- What he did: ${job.summary}.
- Link: ${absolute(job.href)}`,
  )
  .join("\n\n")}

## Resume

- PDF: ${resumeUrl}
- Name: ${SITE_NAME}
- Title: ${roles[0]}
- Location: ${location.city}, ${location.country}
- Email: ${EMAIL}
- Summary: ${howHeWorks} Founder of ${founded.name}.
- ${founded.name} (${founded.url}): ${founded.summary}
- Earth Timeline, live at https://earth-timeline.quantapar.com/: interactive timelines of the Earth since the Big Bang and the Solar System as it is right now.
- Education: ${education.degree}, ${education.school}, ${education.years}.

${questions}

## Services in detail

${servicePages.map(serviceSection).join("\n\n")}

## Guides for clients

${guideLines.join("\n")}

## Elsewhere

${elsewhere.join("\n")}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
