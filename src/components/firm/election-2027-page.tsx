import { PageHero } from "@/components/layout/page-hero";
import { CopyLink, Rich } from "@/components/firm/rich-text";
import { cn } from "@/lib/cn";
import type { ElectionBlock, ElectionPageCopy, ElectionSection, ElectionTable } from "@/lib/content/election-2027/pages";

const SECTION = "relative z-10 mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-16";
const PROSE =
  "max-w-3xl text-sm leading-relaxed text-muted sm:text-base [&_a]:text-fg [&_a]:underline [&_a]:underline-offset-4";
const TH = "border-b border-border px-3 py-2 align-bottom font-mono text-xs uppercase tracking-wide text-subtle";
const TD = "border-b border-border px-3 py-2 text-sm text-muted";
const TOTAL_ROW = /^(All four|All|कुल सीटें)$/;
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export function Election2027Page({ copy }: { copy: ElectionPageCopy }) {
  return (
    <main>
      <PageHero kicker={copy.kicker} title={copy.h1} lede={copy.byline} />

      {copy.intro.length ? (
        <section className="border-b border-border">
          <div className={SECTION}>
            <Blocks blocks={copy.intro} />
          </div>
        </section>
      ) : null}

      {copy.sections.map((section) => (
        <SectionView key={section.id} section={section} />
      ))}
    </main>
  );
}

function SectionView({ section }: { section: ElectionSection }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-h`} className="border-b border-border">
      <div className={SECTION}>
        <h2 id={`${section.id}-h`} className="type-section max-w-4xl text-fg">
          {section.heading}
        </h2>
        {section.blocks.length ? (
          <div className="mt-6">
            <Blocks blocks={section.blocks} />
          </div>
        ) : null}
        {section.faqs?.length ? (
          <div className="mt-8 max-w-3xl divide-y divide-border border-y border-border">
            {section.faqs.map((f) => (
              <div key={f.q} className="py-5">
                <h3 className="font-display text-lg tracking-tight text-fg">{f.q}</h3>
                <p className={`${PROSE} mt-2`}>
                  <Rich text={f.a} />
                </p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function Blocks({ blocks }: { blocks: ElectionBlock[] }) {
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
          case "ul":
            return (
              <ul key={i} className={cn(PROSE, "list-disc space-y-2 pl-5")}>
                {block.items.map((item) => (
                  <li key={item}>{block.enquiry ? <EnquiryItem text={item} /> : <Rich text={item} />}</li>
                ))}
              </ul>
            );
          case "table":
            return <ElectionTableView key={i} table={block.table} caption={block.caption} />;
        }
      })}
    </div>
  );
}

function EnquiryItem({ text }: { text: string }) {
  const parts: { label: string; href?: string }[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    const at = match.index ?? 0;
    if (at > last) parts.push({ label: text.slice(last, at) });
    parts.push({ label: match[1], href: match[2] });
    last = at + match[0].length;
  }
  if (last < text.length) parts.push({ label: text.slice(last) });

  return (
    <>
      {parts.map((part, i) => {
        if (!part.href) return <span key={i}>{part.label}</span>;
        const enquiry = /^(mailto:|https:\/\/wa\.me\/)/.test(part.href);
        if (enquiry) {
          return (
            <a
              key={i}
              href={part.href}
              data-enquiry-click=""
              className="text-fg underline underline-offset-4"
            >
              {part.label}
            </a>
          );
        }
        return (
          <CopyLink key={i} href={part.href} className="text-fg underline underline-offset-4">
            {part.label}
          </CopyLink>
        );
      })}
    </>
  );
}

function ElectionTableView({ table, caption }: { table: ElectionTable; caption: string }) {
  const numeric = (col: number) => table.align[col] === "right";
  return (
    <div
      role="region"
      aria-label={caption}
      tabIndex={0}
      className="max-w-5xl overflow-x-auto rounded-sm border border-border focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
    >
      <table className="w-full border-collapse">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {table.head.map((cell, col) => (
              <th
                key={col}
                scope="col"
                className={cn(
                  TH,
                  numeric(col) ? "min-w-[5.5rem] text-right" : "min-w-[7.5rem] text-left",
                  col === 0 && "sticky left-0 z-10 bg-bg",
                )}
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
              <tr key={row.join("|")} className={total ? "bg-white/5 font-medium" : undefined}>
                {row.map((cell, col) =>
                  col === 0 ? (
                    <th
                      key={col}
                      scope="row"
                      className={cn(TD, "sticky left-0 z-10 bg-bg text-left font-medium text-fg")}
                    >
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
