import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceGraphPageHead } from "@/components/firm/service-page";
import { politicalIntelligence } from "@/lib/content/service-pages-d27";

export const Route = createFileRoute("/political-intelligence")({
  head: () => serviceGraphPageHead(politicalIntelligence),
  component: () => <ServicePage copy={politicalIntelligence} />,
});
