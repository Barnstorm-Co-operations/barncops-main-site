import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceGraphPageHead } from "@/components/firm/service-page";
import { boothManagement } from "@/lib/content/service-pages-d27";

export const Route = createFileRoute("/booth-management")({
  head: () => serviceGraphPageHead(boothManagement),
  component: () => <ServicePage copy={boothManagement} />,
});
