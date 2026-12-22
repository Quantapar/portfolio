import { clientWork } from "../../data/profile";
import { SITE_URL } from "../../lib/seo";
import {
  awardLines,
  background,
  caseStudyLines,
  clientProject,
  counts,
  educationLine,
  elsewhere,
  experiments,
  firstSentence,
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
  stack,
} from "./brief";

/** Written once at build time from the same data the pages show. */
export const dynamic = "force-static";

/** The experiments worth naming in the short brief; the rest are on /work and in /llms-full.txt. */
const HIGHLIGHTS = ["earth-timeline", "gooey-text", "iss-anatomy", "camera-anatomy", "gta-disc", "skeuomorphic-controls"];

function clientLine(client: (typeof clientWork)[number]) {
  const project = clientProject(client.name);
  const name = project ? `[${client.name}](${projectUrl(project)})` : client.name;
  const live = project?.liveUrl ? ` Live: ${project.liveUrl}` : "";
  return `- ${name}, ${client.role.toLowerCase()}: ${client.summary}${live}`;
}

function productLine(project: (typeof ownProducts)[number]) {
  const kind = isConceptRedesign(project) ? ", concept redesign" : "";
  const live = project.liveUrl ? ` Live: ${project.liveUrl}` : "";
  return `- [${projectTitle(project)}](${projectUrl(project)}) (${project.year}${kind}): ${project.summary} Stack: ${stack(project).join(", ")}.${live}`;
}

function experimentLine(project: (typeof experiments)[number]) {
  const live = project.liveUrl ? ` Live: ${project.liveUrl}` : "";
  return `- [${projectTitle(project)}](${projectUrl(project)}): ${firstSentence(project.summary)}${live}`;
}

/** The short brief for agents (llmstxt.org): who he is, how to hire him, and the work that proves it. */
export function GET() {
  const highlights = experiments.filter((project) => HIGHLIGHTS.includes(project.slug));

  const body = `${header}

${hire}

${prices}

${hiredFor}

## Proof of work

${counts}

Client and team work:
${clientWork.map(clientLine).join("\n")}

Case studies:
${caseStudyLines.join("\n")}

Awards:
${awardLines.join("\n")}

${founderLine}

Products and redesigns:
${ownProducts.map(productLine).join("\n")}

## Experiments

Interactive UI studies that run live on their pages. All ${experiments.length}: ${SITE_URL}/work

${highlights.map(experimentLine).join("\n")}

## Background

${background.join("\n")}
${educationLine}

${questions}

## Guides for clients

${guideLines.join("\n")}

## Optional

- [Full brief: every project with its links, the experience in detail and the resume](${SITE_URL}/llms-full.txt)
${elsewhere.join("\n")}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
