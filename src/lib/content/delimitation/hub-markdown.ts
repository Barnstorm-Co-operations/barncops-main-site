/**
 * Parses the D26 hub copy files (hub-en.md, hub-hi.md) into blocks for the page.
 * The copy files are kept verbatim from the attachments; everything above the first `---`
 * is the developer field table and never renders, nor does anything in [[double brackets]].
 * Kept free of `@/` imports so `node --experimental-strip-types --test` can load it.
 */

export type HubTable = {
  head: string[];
  align: ("left" | "right")[];
  rows: string[][];
};

export type HubBlock =
  | { type: "p"; text: string }
  | { type: "quote"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; table: HubTable };

export type HubFaq = { q: string; a: string };

export type HubSection = {
  id: string;
  heading: string;
  blocks: HubBlock[];
  faqs: HubFaq[];
};

export type HubDoc = {
  h1: string;
  byline: string;
  intro: HubBlock[];
  sections: HubSection[];
};

const SITE_ORIGIN = "https://www.barncops.in";

/** Same-site links become paths so the router handles them; /contact?need=advisory maps to CopyLink's "/contact". */
function localiseLinks(text: string) {
  return text.replace(/\]\((https:\/\/www\.barncops\.in)([^)\s]*)\)/g, (_, _origin: string, path: string) => {
    const local = path === "/contact?need=advisory" ? "/contact" : path || "/";
    return `](${local})`;
  });
}

function splitRow(line: string) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function slug(text: string, index: number) {
  if (/[\u0900-\u097F]/.test(text)) return `section-${index + 1}`;
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60)
    .replace(/-$/, "");
}

const SPECIAL = /^(#{1,3} |> |- |\d+\. |\|)/;

export function parseHubMarkdown(source: string): HubDoc {
  const divider = source.search(/^---$/m);
  const body = (divider >= 0 ? source.slice(divider + 3) : source).replace(/\[\[[\s\S]*?\]\]/g, "");
  const lines = body.split("\n");

  let h1 = "";
  let byline = "";
  const intro: HubBlock[] = [];
  const sections: HubSection[] = [];
  let pendingQuestion: string | null = null;

  const push = (block: HubBlock) => {
    const current = sections.at(-1);
    if (current) current.blocks.push(block);
    else if (block.type === "p" && !byline) byline = block.text;
    else intro.push(block);
  };

  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trimEnd();
    if (!line.trim()) {
      i++;
      continue;
    }
    if (line.startsWith("# ")) {
      h1 = line.slice(2).trim();
      i++;
      continue;
    }
    if (line.startsWith("## ")) {
      const heading = line.slice(3).trim();
      sections.push({ id: slug(heading, sections.length), heading, blocks: [], faqs: [] });
      i++;
      continue;
    }
    if (line.startsWith("### ")) {
      pendingQuestion = line.slice(4).trim();
      i++;
      continue;
    }
    if (line.startsWith("|")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) tableLines.push(lines[i++]);
      const [head, rule, ...rows] = tableLines.map(splitRow);
      push({
        type: "table",
        table: {
          head: head.map(localiseLinks),
          align: rule.map((cell) => (cell.endsWith(":") ? "right" : "left")),
          rows: rows.map((row) => row.map(localiseLinks)),
        },
      });
      continue;
    }
    if (line.startsWith("- ") || /^\d+\. /.test(line)) {
      const ordered = !line.startsWith("- ");
      const items: string[] = [];
      while (i < lines.length && (ordered ? /^\d+\. /.test(lines[i]) : lines[i].startsWith("- "))) {
        items.push(localiseLinks(lines[i].replace(/^(- |\d+\. )/, "").trim()));
        i++;
      }
      push(ordered ? { type: "ol", items } : { type: "ul", items });
      continue;
    }
    const quote = line.startsWith("> ");
    const parts: string[] = [];
    while (i < lines.length && lines[i].trim() && (quote ? lines[i].startsWith("> ") : !SPECIAL.test(lines[i]))) {
      parts.push(lines[i].replace(/^> /, "").trim());
      i++;
    }
    const text = localiseLinks(parts.join(" "));
    if (pendingQuestion !== null) {
      sections.at(-1)?.faqs.push({ q: pendingQuestion, a: text });
      pendingQuestion = null;
    } else {
      push(quote ? { type: "quote", text } : { type: "p", text });
    }
  }

  return { h1, byline, intro, sections };
}

export function hubFaqs(doc: HubDoc) {
  return doc.sections.flatMap((s) => s.faqs);
}
