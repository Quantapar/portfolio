import { experience } from "../../data/experience";
import { getProjectsByType, type Project } from "../../data/projects";
import { EMAIL, links, SITE_DESCRIPTION, SITE_NAME } from "../../data/site";
import { SITE_URL } from "../../lib/seo";
import { projectTitle, projectUrl, SERVICES, SKILLS } from "../../lib/structuredData";

/** Written once at build time from the same data the pages show. */
export const dynamic = "force-static";

function entry(project: Project) {
  const tech = project.tech?.length ? ` Built with ${project.tech.join(", ")}.` : "";
  return `- [${projectTitle(project)}](${projectUrl(project)}) (${project.year}): ${project.summary}${tech}`;
}

/** A plain-text brief for agents (llmstxt.org): who this is, what they do, and how to hire them. */
export function GET() {
  const body = `# ${SITE_NAME}

> ${SITE_DESCRIPTION} Based in India and available for freelance projects.

## Hire

- Email: ${EMAIL}
- Book a 30 minute call: ${links.cal}
- Resume: ${SITE_URL}${links.resume}

Services:
${SERVICES.map((service) => `- ${service}`).join("\n")}

Skills: ${SKILLS.join(", ")}.

## Experience

${experience.map((job) => `- ${job.role}, ${job.company} (${job.period.start} to ${job.period.end}): ${job.summary}`).join("\n")}

## Projects

${getProjectsByType("product").map(entry).join("\n")}

## Experiments

Interactive components and interface studies. Each page runs the piece live.

${getProjectsByType("component").map(entry).join("\n")}

## Elsewhere

- X: ${links.x}
- GitHub: ${links.github}
- LinkedIn: ${links.linkedin}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
