import { HireView } from "../../components/pages/HireView";
import { JsonLd } from "../../components/seo/JsonLd";
import { HIRE_DESCRIPTION, pageMetadata } from "../../lib/seo";
import { hireJsonLd } from "../../lib/structuredData";

export const metadata = pageMetadata({
  title: "Hire a Freelance UI/UX Designer & Developer in India",
  description: HIRE_DESCRIPTION,
  path: "/hire",
});

export default function Page() {
  return (
    <>
      <JsonLd data={hireJsonLd()} />
      <HireView />
    </>
  );
}
