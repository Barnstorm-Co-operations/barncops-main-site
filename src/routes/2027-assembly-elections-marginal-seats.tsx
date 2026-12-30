import { createFileRoute } from "@tanstack/react-router";
import { Election2027Page } from "@/components/firm/election-2027-page";
import {
  MARGINAL_SEATS_PAGE,
  electionPageHead,
  marginalSeatsJsonLd,
} from "@/lib/content/election-2027/pages";
import { absoluteUrl, alternateLinks } from "@/lib/seo";

export const Route = createFileRoute("/2027-assembly-elections-marginal-seats")({
  head: () =>
    electionPageHead(
      MARGINAL_SEATS_PAGE,
      marginalSeatsJsonLd(),
      alternateLinks(absoluteUrl(MARGINAL_SEATS_PAGE.path)),
    ),
  component: () => <Election2027Page copy={MARGINAL_SEATS_PAGE} />,
});
