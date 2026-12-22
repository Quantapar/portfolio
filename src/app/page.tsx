import { JsonLd } from "../components/seo/JsonLd";
import { engagements, location, openToWork, pricing } from "../data/profile";
import { services } from "../data/services";
import { personJsonLd } from "../lib/structuredData";
import { HomePage } from "../views/HomePage";

export default function Page() {
  return (
    <>
      <JsonLd data={personJsonLd} />
      <HomePage />
      {/* For screen readers and crawlers: where he works from, what he's open to, what it costs and
          where the hire pages are. Rendered on the server and taken out of the layout by sr-only, so
          it adds no script and moves nothing. The links skip the tab order: a sighted keyboard user
          would otherwise land on something they cannot see. */}
      <p className="sr-only">
        Manu Sharma is a design engineer, UI/UX designer, web designer and frontend developer in {location.city},{" "}
        {location.country}, working remotely with clients worldwide.
        {openToWork &&
          ` Open to ${new Intl.ListFormat("en", { type: "conjunction" }).format(engagements.map((kind) => kind.toLowerCase()))}.`}{" "}
        Landing pages from ${Math.min(...services.map((service) => service.price.from))}, ${pricing.hourly.min} to $
        {pricing.hourly.max} an hour. <a href="/hire" tabIndex={-1}>Hire him</a>,{" "}
        <a href="/services" tabIndex={-1}>see services and prices</a>,{" "}
        <a href="/case-studies" tabIndex={-1}>read his case studies</a> or{" "}
        <a href="/guides" tabIndex={-1}>read his guides to hiring a designer</a>.
      </p>
    </>
  );
}
