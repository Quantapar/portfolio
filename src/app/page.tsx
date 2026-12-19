import { JsonLd } from "../components/seo/JsonLd";
import { engagements, location, openToWork } from "../data/profile";
import { personJsonLd } from "../lib/structuredData";
import { HomePage } from "../views/HomePage";

export default function Page() {
  return (
    <>
      <JsonLd data={personJsonLd} />
      <HomePage />
      {/* For screen readers and crawlers: where he works from and what he's open to. Rendered on
          the server and taken out of the layout by sr-only, so it adds no script and moves nothing. */}
      <p className="sr-only">
        Manu Sharma is a design engineer, UI/UX designer and web designer in {location.city},{" "}
        {location.country}, working remotely with clients worldwide.
        {openToWork &&
          ` Open to ${new Intl.ListFormat("en", { type: "conjunction" }).format(engagements.map((kind) => kind.toLowerCase()))}.`}
      </p>
    </>
  );
}
