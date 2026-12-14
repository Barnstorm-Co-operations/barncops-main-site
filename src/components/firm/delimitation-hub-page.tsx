import { Link } from "@tanstack/react-router";
import { PageHero } from "@/components/layout/page-hero";
import {
  DELIMITATION_HUB_COPY,
  type DelimitationLocale,
} from "@/lib/content/delimitation/hub-copy";
import { DELIMITATION_SEAT_ROWS, LS_TOTALS } from "@/lib/content/delimitation/seat-table";

const SECTION = "relative z-10 mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-16";
const PROSE =
  "max-w-3xl text-sm leading-relaxed text-muted sm:text-base [&_a]:text-fg [&_a]:underline-offset-4 hover:[&_a]:underline";
const TH = "border-b border-border px-3 py-2 text-left font-mono text-xs uppercase tracking-wide text-subtle";
const TD = "border-b border-border px-3 py-2 text-sm text-muted";

type FaqItem = { q: string; a: string };

export function DelimitationHubPage({
  locale,
  faqs,
  alternatePath,
}: {
  locale: DelimitationLocale;
  faqs: FaqItem[];
  alternatePath: string;
}) {
  const c = DELIMITATION_HUB_COPY[locale];
  const stateCol = locale === "hi" ? "stateHi" : "state";

  return (
    <main>
      <PageHero kicker="Delimitation 2026" title={c.h1} lede={c.byline}>
        <p className={`${PROSE} mt-4 max-w-3xl`}>{c.lastUpdated}</p>
        <p className="mt-6">
          <Link to={alternatePath} className="text-sm text-fg underline-offset-4 hover:underline">
            {locale === "en" ? "हिंदी में पढ़ें" : "Read in English"}
          </Link>
        </p>
      </PageHero>

      <section className="border-b border-border">
        <div className={SECTION}>
          <blockquote className={`${PROSE} border-l-2 border-accent pl-4 font-medium text-fg`}>{c.lead}</blockquote>

          <h2 className="type-section mt-12 text-fg">{c.tableHeading}</h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse">
              <thead>
                <tr>
                  <th className={TH}>{c.colState}</th>
                  <th className={TH}>{c.colNow}</th>
                  <th className={TH}>{c.colPlus50}</th>
                  <th className={TH}>{c.colMap}</th>
                  <th className={TH}>{c.colRoundUp}</th>
                </tr>
              </thead>
              <tbody>
                {DELIMITATION_SEAT_ROWS.map((row) => (
                  <tr key={row.state}>
                    <td className={`${TD} font-medium text-fg`}>{row[stateCol as "state" | "stateHi"]}</td>
                    <td className={TD}>{row.lsNow}</td>
                    <td className={TD}>{row.lsPlus50}</td>
                    <td className={TD}>{row.lsMap}</td>
                    <td className={TD}>{row.lsRoundUp}</td>
                  </tr>
                ))}
                <tr className="bg-muted/20 font-medium text-fg">
                  <td className={TD}>Total</td>
                  <td className={TD}>{LS_TOTALS.now}</td>
                  <td className={TD}>{LS_TOTALS.plus50Exact}</td>
                  <td className={TD}>{LS_TOTALS.mapNov28}</td>
                  <td className={TD}>{LS_TOTALS.allHalvesUp}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="mt-10 font-display text-xl tracking-tight text-fg">{c.totalsHeading}</h3>
          <ul className={`${PROSE} mt-4 list-disc space-y-2 pl-5`}>
            {c.totals.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>

          <p className={`${PROSE} mt-10`}>{c.atlasLead}</p>
          <ul className={`${PROSE} mt-4 list-disc space-y-2 pl-5`}>
            <li>
              <a href="https://atlas.barncops.in/delimitation/" rel="noopener noreferrer">
                {c.atlasCta}
              </a>
            </li>
            <li>
              <a href="https://atlas.barncops.in/delimitation/bill-2026/" rel="noopener noreferrer">
                {c.billCta}
              </a>
            </li>
            <li>
              <a href="https://doi.org/10.5281/zenodo.24892757" rel="noopener noreferrer">
                Zenodo working paper (DOI 10.5281/zenodo.24892757)
              </a>
            </li>
          </ul>
          <p className={`${PROSE} mt-8`}>
            <Link to={c.profileHref}>{c.profileCta}</Link>.
          </p>
        </div>
      </section>

      <section className="border-b border-border">
        <div className={SECTION}>
          <h2 className="type-section text-fg">{c.faqHeading}</h2>
          <div className="mt-8 max-w-3xl divide-y divide-border border-y border-border">
            {faqs.map((f) => (
              <hgroup key={f.q} className="py-5">
                <h3 className="font-display text-lg tracking-tight text-fg">{f.q}</h3>
                <p className={`${PROSE} mt-2`}>{f.a}</p>
              </hgroup>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

type JsonLdGraph = {
  "@graph"?: { "@type"?: string; mainEntity?: { name: string; acceptedAnswer: { text: string } }[] }[];
};

export function faqsFromJsonLd(graph: JsonLdGraph) {
  const faqNode = graph["@graph"]?.find((n) => n["@type"] === "FAQPage");
  const items = faqNode?.mainEntity ?? [];
  return items.map((q) => ({ q: q.name, a: q.acceptedAnswer.text }));
}