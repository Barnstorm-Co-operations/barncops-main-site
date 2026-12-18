import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceGraphPageHead } from "@/components/firm/service-page";
import { electionWarRoom } from "@/lib/content/service-pages-d27";

export const Route = createFileRoute("/election-war-room")({
  head: () => serviceGraphPageHead(electionWarRoom),
  component: () => <ServicePage copy={electionWarRoom} />,
});
