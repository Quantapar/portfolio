import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "../../../components/pages/CaseStudyView";
import { JsonLd } from "../../../components/seo/JsonLd";
import { caseStudies, getCaseStudy } from "../../../data/caseStudies";
import { pageMetadata } from "../../../lib/seo";
import { caseStudyJsonLd } from "../../../lib/structuredData";

type PageProps = {
  params: Promise<{ slug: string }>;
};

// Every case study is built ahead of time; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};

  return pageMetadata({ title: study.title, description: study.description, path: `/case-studies/${study.slug}` });
}

export default async function Page({ params }: PageProps) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();

  return (
    <>
      <JsonLd data={caseStudyJsonLd(study)} />
      <CaseStudyView study={study} />
    </>
  );
}
