import { createFileRoute } from "@tanstack/react-router";
import { DelimitationHubPage, faqsFromJsonLd } from "@/components/firm/delimitation-hub-page";
import { DELIMITATION_HUB_COPY } from "@/lib/content/delimitation/hub-copy";
import hubHiGraph from "@/lib/content/delimitation/hub-hi.jsonld.json";
import { absoluteUrl, alternateLinksBilingual, jsonLdScript } from "@/lib/seo";

const c = DELIMITATION_HUB_COPY.hi;
const faqs = faqsFromJsonLd(hubHiGraph);

export const Route = createFileRoute("/hi/delimitation")({
  head: () => ({
    meta: [
      { title: c.title },
      { name: "description", content: c.description },
      { property: "og:title", content: c.title },
      { property: "og:description", content: c.description },
      { property: "og:url", content: absoluteUrl(c.path) },
      { property: "og:locale", content: c.ogLocale },
      { name: "language", content: "hi" },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl(c.path) },
      ...alternateLinksBilingual(DELIMITATION_HUB_COPY.en.path, c.path),
    ],
    scripts: [jsonLdScript(hubHiGraph)],
  }),
  component: () => (
    <DelimitationHubPage locale="hi" faqs={faqs} alternatePath={DELIMITATION_HUB_COPY.en.path} />
  ),
});