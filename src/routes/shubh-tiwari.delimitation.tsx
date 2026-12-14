import { Link, createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/layout/page-hero";
import { DELIMITATION_HUB_COPY } from "@/lib/content/delimitation/hub-copy";
import { absoluteUrl, alternateLinksBilingual } from "@/lib/seo";

const TITLE = "Shubh Tiwari: Delimitation Analyst & Election Strategist";
const DESCRIPTION =
  "Shubh Tiwari of Barnstorm Co-operations on India's delimitation: 50% uniform rise vs population formula, the law, state-wise seats. Talk to Shubh.";
const PATH = "/shubh-tiwari/delimitation";
const HI_PATH = "/hi/shubh-tiwari/delimitation";

export const Route = createFileRoute("/shubh-tiwari/delimitation")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex,nofollow" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: absoluteUrl(PATH) },
    ],
    links: [{ rel: "canonical", href: absoluteUrl(PATH) }, ...alternateLinksBilingual(PATH, HI_PATH)],
  }),
  component: D20En,
});

const PROSE = "max-w-3xl text-sm leading-relaxed text-muted sm:text-base [&_a]:text-fg [&_a]:underline-offset-4 hover:[&_a]:underline";

function D20En() {
  return (
    <main>
      <PageHero
        kicker="Shubh Tiwari"
        title="Shubh Tiwari: Delimitation Analyst & Election Strategist"
        lede="Election Strategist & Data Analyst, Founder, Barnstorm Co-operations · Last updated: 14 December 2026, IST"
      />
      <section className="border-b border-border">
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-16">
          <blockquote className={`${PROSE} border-l-2 border-accent pl-4 font-medium text-fg`}>
            Shubh Tiwari is an election strategist and data analyst from Bhopal and the Founder of Barnstorm
            Co-operations. He works on delimitation: how India's Lok Sabha and assembly seats are counted and redrawn,
            what the law allows, and what different formulas would mean for each state.
          </blockquote>
          <p className={`${PROSE} mt-6`}>
            Where things stand (14 December 2026). The Constitution (132nd Amendment) Bill, 2026 became the
            Constitution (One Hundred and Seventh Amendment) Act, 2026 and the Delimitation (Second) Bill, 2026 became
            the Delimitation (Second) Act, 2026. President Droupadi Murmu gave assent on 12 December 2026. The
            Delimitation Commission has to be set up next. Source: PIB, 12 December 2026.
          </p>
          <p className={`${PROSE} mt-6`}>
            <Link to={DELIMITATION_HUB_COPY.en.path}>Delimitation 2026 hub</Link> ·{" "}
            <a href="https://atlas.barncops.in/delimitation/">Atlas data and method</a> ·{" "}
            <Link to="/contact">Contact BarnCops</Link>
          </p>
          <p className={`${PROSE} mt-4 text-subtle`}>
            This page is not indexed yet. Full expert profile copy ships when Shubh approves go-live.
          </p>
        </div>
      </section>
    </main>
  );
}