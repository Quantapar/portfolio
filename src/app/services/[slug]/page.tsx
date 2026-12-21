import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceView } from "../../../components/pages/ServiceView";
import { JsonLd } from "../../../components/seo/JsonLd";
import { getService, services } from "../../../data/services";
import { pageMetadata } from "../../../lib/seo";
import { serviceJsonLd } from "../../../lib/structuredData";

type PageProps = {
  params: Promise<{ slug: string }>;
};

// Every service page is built ahead of time; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};

  return pageMetadata({ title: service.title, description: service.description, path: `/services/${service.slug}` });
}

export default async function Page({ params }: PageProps) {
  const service = getService((await params).slug);
  if (!service) notFound();

  return (
    <>
      <JsonLd data={serviceJsonLd(service)} />
      <ServiceView service={service} />
    </>
  );
}
