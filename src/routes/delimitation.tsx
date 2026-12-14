import { createFileRoute } from "@tanstack/react-router";
import { DelimitationHubPage } from "@/components/firm/delimitation-hub-page";
import {
  DELIMITATION_HUB_COPY,
  DELIMITATION_HUB_OG_IMAGE,
  DELIMITATION_HUB_ROBOTS,
} from "@/lib/content/delimitation/hub-copy";
import hubEnGraph from "@/lib/content/delimitation/hub-en.jsonld.json";
import { absoluteUrl, alternateLinksBilingual, jsonLdScript } from "@/lib/seo";

const c = DELIMITATION_HUB_COPY.en;

export const Route = createFileRoute("/delimitation")({
  head: () => ({
    meta: [
      { title: c.title },
      { name: "description", content: c.description },
      { name: "robots", content: DELIMITATION_HUB_ROBOTS },
      { property: "og:title", content: c.title },
      { property: "og:description", content: c.description },
      { property: "og:url", content: absoluteUrl(c.path) },
      { property: "og:locale", content: c.ogLocale },
      { property: "og:image", content: DELIMITATION_HUB_OG_IMAGE },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl(c.path) },
      ...alternateLinksBilingual(c.path, DELIMITATION_HUB_COPY.hi.path),
    ],
    scripts: [jsonLdScript(hubEnGraph)],
  }),
  component: () => <DelimitationHubPage locale="en" alternatePath={DELIMITATION_HUB_COPY.hi.path} />,
});
