import { JsonLd } from "../../components/seo/JsonLd";
import { projects } from "../../data/projects";
import { pageMetadata } from "../../lib/seo";
import { workIndexJsonLd } from "../../lib/structuredData";
import { WorkIndexPage } from "../../views/WorkIndexPage";

export const metadata = pageMetadata({ title: "Work", path: "/work" });

export default function Page() {
  return (
    <>
      <JsonLd data={workIndexJsonLd(projects)} />
      <WorkIndexPage />
    </>
  );
}
