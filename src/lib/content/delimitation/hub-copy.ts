import hubEnMarkdown from "./hub-en.md?raw";
import hubHiMarkdown from "./hub-hi.md?raw";
import { parseHubMarkdown } from "./hub-markdown";

export type DelimitationLocale = "en" | "hi";

/** Head tags from the field table of each copy file; the page body is the copy file itself. */
export const DELIMITATION_HUB_COPY = {
  en: {
    title: "Delimitation 2026: State-wise Lok Sabha and Assembly Seats",
    description:
      "Delimitation Act 2026 is in force. State-wise seats: Lok Sabha 543 to 816 or 824, assemblies up 50%, SC, ST and women's seats. Updated 14 Dec 2026.",
    path: "/delimitation",
    lang: "en-IN",
    ogLocale: "en_IN",
    switchLabel: "हिंदी में पढ़ें",
    doc: parseHubMarkdown(hubEnMarkdown),
  },
  hi: {
    title: "परिसीमन 2026: राज्यवार लोकसभा और विधानसभा सीटें",
    description:
      "परिसीमन अधिनियम 2026 लागू है। राज्यवार सीटें: लोकसभा 543 से 816 या 824, विधानसभा 50% ज्यादा, SC, ST और महिला सीटें। 14 दिसंबर 2026 तक अपडेट।",
    path: "/hi/delimitation",
    lang: "hi",
    ogLocale: "hi_IN",
    switchLabel: "Read in English",
    doc: parseHubMarkdown(hubHiMarkdown),
  },
} as const;

export const DELIMITATION_HUB_ROBOTS = "index,follow,max-image-preview:large";
export const DELIMITATION_HUB_OG_IMAGE = "https://www.barncops.in/images/shubh-tiwari-og.jpg";
