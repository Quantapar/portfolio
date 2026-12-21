import { GuidesIndex } from "../../components/pages/GuidesIndex";
import { GUIDES_DESCRIPTION, pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata({
  title: "Guides for Hiring a Web Designer or Design Engineer",
  description: GUIDES_DESCRIPTION,
  path: "/guides",
});

export default function Page() {
  return <GuidesIndex />;
}
