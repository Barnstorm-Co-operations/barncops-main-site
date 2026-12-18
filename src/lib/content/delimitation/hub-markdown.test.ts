import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { hubFaqs, parseHubMarkdown, type HubDoc } from "./hub-markdown.ts";
import { DELIMITATION_SEAT_ROWS, LS_TOTALS } from "./seat-table.ts";

const read = (name: string) => readFileSync(new URL(`./${name}`, import.meta.url), "utf8");

const LOCALES = [
  { md: "hub-en.md", jsonld: "hub-en.jsonld.json", state: "state", total: "Total" },
  { md: "hub-hi.md", jsonld: "hub-hi.jsonld.json", state: "stateHi", total: "कुल" },
] as const;

function tables(doc: HubDoc) {
  return [...doc.intro, ...doc.sections.flatMap((s) => s.blocks)].flatMap((b) =>
    b.type === "table" ? [b.table] : [],
  );
}

for (const l of LOCALES) {
  const doc = parseHubMarkdown(read(l.md));

  test(`${l.md}: FAQPage JSON-LD equals the visible FAQ`, () => {
    const graph = JSON.parse(read(l.jsonld)) as {
      "@graph": { "@type": string; mainEntity?: { name: string; acceptedAnswer: { text: string } }[] }[];
    };
    const faq = graph["@graph"].find((n) => n["@type"] === "FAQPage")?.mainEntity ?? [];
    const visible = hubFaqs(doc);
    assert.equal(visible.length, 13);
    assert.deepEqual(
      visible,
      faq.map((q) => ({ q: q.name, a: q.acceptedAnswer.text })),
    );
  });

  test(`${l.md}: Lok Sabha table matches the seat CSV`, () => {
    const ls = tables(doc)[1];
    const body = ls.rows.filter((r) => r[0] !== l.total);
    assert.deepEqual(
      body.map((r) => r.map((cell, i) => (i === 0 ? cell : Number(cell)))),
      DELIMITATION_SEAT_ROWS.map((r) => [r[l.state], r.lsNow, r.lsPlus50, r.lsMap, r.lsRoundUp]),
    );
    assert.deepEqual(ls.rows.at(-1), [
      l.total,
      String(LS_TOTALS.now),
      String(LS_TOTALS.plus50Exact),
      String(LS_TOTALS.mapNov28),
      String(LS_TOTALS.allHalvesUp),
    ]);
  });

  test(`${l.md}: no field table, maintainer note or bracket text renders`, () => {
    const strings: string[] = [];
    JSON.stringify(doc, (_, v) => (typeof v === "string" && strings.push(v), v));
    const rendered = strings.join("\n");
    assert.equal(rendered.includes("[["), false);
    assert.equal(rendered.includes("]]"), false);
    assert.equal(rendered.includes("MAINTAINER"), false);
    assert.equal(rendered.includes("Title tag"), false);
    assert.equal(tables(doc).length, 6);
    assert.ok(doc.byline.includes("18"));
  });
}
