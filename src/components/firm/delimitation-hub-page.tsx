import { Link } from "@tanstack/react-router";
import { PageHero } from "@/components/layout/page-hero";
import { Rich } from "@/components/firm/rich-text";
import { cn } from "@/lib/cn";
import {
  DELIMITATION_HUB_COPY,
  type DelimitationLocale,
} from "@/lib/content/delimitation/hub-copy";
import type { HubBlock, HubSection, HubTable } from "@/lib/content/delimitation/hub-markdown";

const SECTION = "relative z-10 mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-16";
const PROSE =
  "max-w-3xl text-sm leading-relaxed text-muted sm:text-base [&_a]:text-fg [&_a]:underline [&_a]:underline-offset-4";
const TH = "border-b border-border px-3 py-2 align-bottom font-mono text-xs uppercase tracking-wide text-subtle";
const TD = "border-b border-border px-3 py-2 text-sm text-muted";
const TOTAL_ROW = /^(Total|कुल)$/;

export function DelimitationHubPage({
  locale,
  alternatePath,
}: {
  locale: DelimitationLocale;
  alternatePath: string;
}) {
  const c = DELIMITATION_HUB_COPY[locale];
  const { doc } = c;

  return (
    <main>
      <PageHero kicker="Delimitation 2026" title={doc.h1} lede={doc.byline}>
        <p className="mt-6">
          <Link to={alternatePath} className="text-sm text-fg underline-offset-4 hover:underline">
            {c.switchLabel}
          </Link>
        </p>
      </PageHero>

      {doc.intro.length ? (
        <section className="border-b border-border">
          <div className={SECTION}>
            <Blocks blocks={doc.intro} caption={doc.h1} />
          </div>
        </section>
      ) : null}

      {doc.sections.map((section) => (
        <HubSectionView key={section.id} section={section} />
      ))}
    </main>
  );
}

function HubSectionView({ section }: { section: HubSection }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-h`} className="border-b border-border">
      <div className={SECTION}>
        <h2 id={`${section.id}-h`} className="type-section max-w-4xl text-fg">
          {section.heading}
        </h2>
        {section.blocks.length ? (
          <div className="mt-6">
            <Blocks blocks={section.blocks} caption={section.heading} />
          </div>
        ) : null}
        {section.faqs.length ? (
          <div className="mt-8 max-w-3xl divide-y divide-border border-y border-border">
            {section.faqs.map((f) => (
              <div key={f.q} className="py-5">
                <h3 className="font-display text-lg tracking-tight text-fg">{f.q}</h3>
                <p className={`${PROSE} mt-2`}>{f.a}</p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function Blocks({ blocks, caption }: { blocks: HubBlock[]; caption: string }) {
  return (
    <div className="space-y-5">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "p":
            return (
              <p key={i} className={PROSE}>
                <Rich text={block.text} />
              </p>
            );
          case "quote":
            return (
              <blockquote key={i} className={`${PROSE} border-l-2 border-accent pl-4 font-medium text-fg`}>
                <Rich text={block.text} />
              </blockquote>
            );
          case "ul":
          case "ol": {
            const List = block.type === "ul" ? "ul" : "ol";
            return (
              <List
                key={i}
                className={cn(PROSE, "space-y-2 pl-5", block.type === "ul" ? "list-disc" : "list-decimal")}
              >
                {block.items.map((item) => (
                  <li key={item}>
                    <Rich text={item} />
                  </li>
                ))}
              </List>
            );
          }
          case "table":
            return <HubTableView key={i} table={block.table} caption={caption} />;
        }
      })}
    </div>
  );
}

function HubTableView({ table, caption }: { table: HubTable; caption: string }) {
  const numeric = (col: number) => table.align[col] === "right";
  return (
    <div
      role="region"
      aria-label={caption}
      tabIndex={0}
      className="max-w-4xl overflow-x-auto rounded-sm border border-border focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
    >
      <table className="w-full border-collapse">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {table.head.map((cell, col) => (
              <th
                key={col}
                scope="col"
                className={cn(TH, numeric(col) ? "min-w-[5.5rem] text-right" : "min-w-[9rem] text-left")}
              >
                <Rich text={cell} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => {
            const total = TOTAL_ROW.test(row[0] ?? "");
            return (
              <tr key={row[0]} className={total ? "bg-white/5 font-medium" : undefined}>
                {row.map((cell, col) =>
                  col === 0 ? (
                    <th key={col} scope="row" className={cn(TD, "text-left font-medium text-fg")}>
                      <Rich text={cell} />
                    </th>
                  ) : (
                    <td
                      key={col}
                      className={cn(
                        TD,
                        numeric(col) && "whitespace-nowrap text-right tabular-nums",
                        total && "text-fg",
                      )}
                    >
                      <Rich text={cell} />
                    </td>
                  ),
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
