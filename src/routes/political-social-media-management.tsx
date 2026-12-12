import { createFileRoute } from "@tanstack/react-router";
import { PhotoCard } from "@/components/firm/photo-card";
import { ServicePage, servicePageHead } from "@/components/firm/service-page";
import { PHOTOS } from "@/lib/content/photos";
import { politicalSocialMediaManagement } from "@/lib/content/service-pages";

export const Route = createFileRoute("/political-social-media-management")({
  head: () => servicePageHead(politicalSocialMediaManagement),
  component: () => (
    <ServicePage
      copy={politicalSocialMediaManagement}
      feature={
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <PhotoCard
            photo={PHOTOS.smmTeam}
            fadeTop
            sizes="(min-width: 1024px) 60vw, calc(100vw - 48px)"
            className="lg:flex-1"
          />
          <PhotoCard photo={PHOTOS.smmTrainingMumbai} className="lg:shrink-0" />
        </div>
      }
    />
  ),
});
