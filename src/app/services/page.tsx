import { ServicesIndex } from "../../components/pages/ServicesIndex";
import { JsonLd } from "../../components/seo/JsonLd";
import { pageMetadata, SERVICES_DESCRIPTION } from "../../lib/seo";
import { servicesIndexJsonLd } from "../../lib/structuredData";

export const metadata = pageMetadata({
  title: "Web Design & UI/UX Services and Prices",
  description: SERVICES_DESCRIPTION,
  path: "/services",
});

export default function Page() {
  return (
    <>
      <JsonLd data={servicesIndexJsonLd()} />
      <ServicesIndex />
    </>
  );
}
