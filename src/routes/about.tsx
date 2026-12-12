import { Link, createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/layout/page-hero";
import { ClientRoster } from "@/components/firm/client-roster";
import { GlowAvatar } from "@/components/firm/glow-avatar";
import { MetricsBar } from "@/components/firm/metrics-bar";
import { PhotoCard } from "@/components/firm/photo-card";
import { ResearchMedia } from "@/components/firm/research-media";
import { Rich } from "@/components/firm/rich-text";
import { PHOTOS, PHOTO_SECTIONS } from "@/lib/content/photos";
import { OFFICES, PRINCIPLES } from "@/lib/content/firm";
import { FOUNDER } from "@/lib/content/clients";
import { ORGANIZATION_JSON_LD, breadcrumbJsonLd, jsonLdScript, pageHead } from "@/lib/seo";
import { useCopy, useT } from "@/lib/i18n";

const FOUNDER_PROFILES = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shubhspeaks" },
  { label: "X", href: "https://x.com/shubhspeaks" },
  { label: "Instagram", href: "https://www.instagram.com/shubhspeaks" },
  { label: "YouTube", href: "https://www.youtube.com/@shubhspeaks" },
] as const;

export const Route = createFileRoute("/about")({
  head: () => ({
    ...pageHead(
      "About Barnstorm Co-operations | Political Consulting, Bhopal",
      "Shubh Tiwari started Barnstorm in 2019 as individual projects; the company was registered in 2021. Work spans 10+ states and 200+ assembly segments.",
      "/about",
    ),
    scripts: [
      jsonLdScript(ORGANIZATION_JSON_LD),
      jsonLdScript(breadcrumbJsonLd([["The Agency", "/about"]])),
    ],
  }),
  component: About,
});

function About() {
  const t = useT();
  const photoCopy = useCopy(PHOTO_SECTIONS);
  return (
    <main>
      <PageHero kicker={t("aboutKicker")} title={t("aboutTitle")} lede={t("aboutLede")} />
      <MetricsBar />

      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl items-center gap-12 relative z-10 px-6 py-16 md:px-12 md:py-24 lg:grid-cols-12 lg:gap-16">
          <div className="flex justify-center lg:col-span-5">
            <GlowAvatar
              src={FOUNDER.photo}
              alt={t("founderName")}
              glow="teal"
              size="xl"
              kind="upper"
            />
          </div>
          <div className="lg:col-span-7">
            <p className="eyebrow">{t("founderTitle")}</p>
            <h2 className="type-section mt-3 text-fg">{t("founderName")}</h2>
            <p className="mt-4">
              <Link
                to="/shubh-tiwari"
                className="text-sm text-fg underline decoration-border underline-offset-4 transition-colors duration-150 hover:decoration-fg"
              >
                Shubh Tiwari – founder profile
              </Link>
              {" · "}
              <Link
                to="/media"
                className="text-sm text-fg underline decoration-border underline-offset-4 transition-colors duration-150 hover:decoration-fg"
              >
                Media &amp; Appearances
              </Link>
            </p>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {t("founderBio")}
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {FOUNDER_PROFILES.map((profile) => (
                <li key={profile.href}>
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-fg underline decoration-border underline-offset-4 transition-colors duration-150 hover:decoration-fg"
                  >
                    {profile.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ResearchMedia variant="about" />

      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-12">
          <p className="eyebrow">Election Atlas</p>
          <h2 className="type-section mt-3 max-w-3xl text-fg">
            How the last result landed, and where the next one is decided
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            The written pages on the Atlas are the retrospectives and the forecasts: vote
            conversion, the seats that moved, and the swing that would change the next house.
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <a
                href="https://atlas.barncops.in/analysis/"
                className="text-sm text-fg underline decoration-border underline-offset-4 hover:decoration-fg"
              >
                Election analysis
              </a>
            </li>
            <li>
              <a
                href="https://atlas.barncops.in/upcoming/"
                className="text-sm text-fg underline decoration-border underline-offset-4 hover:decoration-fg"
              >
                Upcoming elections and forecasts
              </a>
            </li>
          </ul>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 py-16 md:px-12 md:py-24 lg:grid-cols-2">
          <div>
            <p className="eyebrow">{t("visionKicker")}</p>
            <h2 className="type-section mt-3 text-slate-100">{t("visionTitle")}</h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
              <Rich text={t("visionBody")} />
            </p>
            <div className="relative z-10 mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/mandata">{t("gatewayCta")}</Link>
              </Button>
              <Button asChild variant="secondary">
                <Link to="/console">{t("osOpen")}</Link>
              </Button>
            </div>
          </div>
          <PhotoCard
            photo={PHOTOS.womenVoters}
            sizes="(min-width: 1024px) 50vw, calc(100vw - 48px)"
            className="justify-self-center"
          />
        </div>
      </section>

      <section className="border-b border-border" aria-labelledby="about-team">
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 md:px-12 md:py-24">
          <p className="eyebrow">{photoCopy.teamKicker}</p>
          <h2 id="about-team" className="type-section mt-3 max-w-3xl text-slate-100">
            {photoCopy.teamTitle}
          </h2>
          <PhotoCard photo={PHOTOS.smmTeam} fadeTop className="mt-10" />

          <h3 className="mt-16 font-display text-2xl tracking-tight text-slate-100">
            {photoCopy.multiCycleTitle}
          </h3>
          <p className="mt-2 font-mono text-xs tracking-wide text-slate-400">
            {photoCopy.multiCycleKicker}
          </p>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 sm:gap-6 lg:max-w-[784px]">
            <PhotoCard
              photo={PHOTOS.panipatTeam}
              sizes="(min-width: 640px) 380px, calc(100vw - 48px)"
            />
            <PhotoCard photo={PHOTOS.panipatPi} />
          </div>

          <h3 className="mt-16 font-display text-2xl tracking-tight text-slate-100">
            {photoCopy.crossPartyTitle}
          </h3>
          <p className="mt-2 font-mono text-xs tracking-wide text-slate-400">
            {photoCopy.crossPartyKicker}
          </p>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 sm:gap-6 lg:max-w-[824px]">
            <PhotoCard photo={PHOTOS.rahulTeam} />
            <PhotoCard photo={PHOTOS.tharoorCwc} />
          </div>
        </div>
      </section>

      <ClientRoster />

      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl relative z-10 px-6 py-16 md:px-12 md:py-24">
          <p className="eyebrow">{t("principles")}</p>
          <h2 className="type-section mt-3 text-fg">{t("principlesTitle")}</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <article key={p.title} className="border-t border-border pt-6">
                <h3 className="font-display text-xl tracking-tight text-fg">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl relative z-10 px-6 py-16 md:px-12 md:py-24">
          <p className="eyebrow">{t("studios")}</p>
          <h2 className="type-section mt-3 text-fg">{t("studiosTitle")}</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {OFFICES.map((o) => (
              <article key={o.city} className="bg-surface p-6 shadow-[var(--shadow-border)]">
                <h3 className="font-display text-2xl tracking-tight text-fg">{o.city}</h3>
                <p className="mt-2 text-sm text-muted">{o.role}</p>
                <p className="mt-4 font-mono text-xs text-subtle">{o.address}</p>
              </article>
            ))}
          </div>
          <div className="mt-10">
            <Button asChild>
              <Link to="/roster">We're hiring: see The Roster</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
