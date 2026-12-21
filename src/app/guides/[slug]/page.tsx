import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideView } from "../../../components/pages/GuideView";
import { JsonLd } from "../../../components/seo/JsonLd";
import { getGuide, guides } from "../../../data/guides";
import { pageMetadata } from "../../../lib/seo";
import { guideJsonLd } from "../../../lib/structuredData";

type PageProps = {
  params: Promise<{ slug: string }>;
};

// Every guide is built ahead of time; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  if (!guide) return {};

  return pageMetadata({ title: guide.title, description: guide.description, path: `/guides/${guide.slug}` });
}

export default async function Page({ params }: PageProps) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();

  return (
    <>
      <JsonLd data={guideJsonLd(guide)} />
      <GuideView guide={guide} />
    </>
  );
}
