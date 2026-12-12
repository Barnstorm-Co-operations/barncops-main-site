import { createFileRoute } from "@tanstack/react-router";
import { PhotoCard } from "@/components/firm/photo-card";
import { ServicePage, servicePageHead } from "@/components/firm/service-page";
import { PHOTOS } from "@/lib/content/photos";
import { politicalConsulting } from "@/lib/content/service-pages";

export const Route = createFileRoute("/political-consulting")({
  head: () => servicePageHead(politicalConsulting),
  component: () => (
    <ServicePage copy={politicalConsulting} feature={<PhotoCard photo={PHOTOS.kalahandi} />} />
  ),
});
