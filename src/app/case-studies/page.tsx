import { CaseStudiesIndex } from "../../components/pages/CaseStudiesIndex";
import { CASE_STUDIES_DESCRIPTION, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata({
  title: "Web Design Case Studies",
  description: CASE_STUDIES_DESCRIPTION,
  path: "/case-studies",
});

export default function Page() {
  return <CaseStudiesIndex />;
}
