import { createFileRoute } from "@tanstack/react-router";
import { Election2027Page } from "@/components/firm/election-2027-page";
import { HINDI_UP_PAGE, electionPageHead, hindiUpJsonLd } from "@/lib/content/election-2027/pages";
import { absoluteUrl } from "@/lib/seo";

const url = absoluteUrl(HINDI_UP_PAGE.path);

export const Route = createFileRoute("/hi/up-election-2027")({
  head: () =>
    electionPageHead(HINDI_UP_PAGE, hindiUpJsonLd(), [
      { rel: "alternate", hreflang: "hi-IN", href: url },
      { rel: "alternate", hreflang: "x-default", href: url },
    ]),
  component: () => <Election2027Page copy={HINDI_UP_PAGE} />,
});
