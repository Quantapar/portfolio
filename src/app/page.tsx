import { JsonLd } from "../components/seo/JsonLd";
import { personJsonLd } from "../lib/structuredData";
import { HomePage } from "../views/HomePage";

export default function Page() {
  return (
    <>
      <JsonLd data={personJsonLd} />
      <HomePage />
    </>
  );
}
