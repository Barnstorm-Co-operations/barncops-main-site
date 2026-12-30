import { createFileRoute } from "@tanstack/react-router";
import { Election2027Page } from "@/components/firm/election-2027-page";
import { HUB_PAGE, electionPageHead, hubJsonLd } from "@/lib/content/election-2027/pages";
import { absoluteUrl, alternateLinks } from "@/lib/seo";

export const Route = createFileRoute("/2027-assembly-elections")({
  head: () => electionPageHead(HUB_PAGE, hubJsonLd(), alternateLinks(absoluteUrl(HUB_PAGE.path))),
  component: () => <Election2027Page copy={HUB_PAGE} />,
});
