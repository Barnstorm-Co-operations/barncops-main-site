import { Link, createFileRoute } from "@tanstack/react-router";
import { alternateLinks, breadcrumbJsonLd, jsonLdScript } from "@/lib/seo";

const SITE = "https://www.barncops.in";
const PAGE_URL = SITE + "/shubh-tiwari";
const PHOTO_URL = SITE + "/images/shubh-tiwari.jpg";
const TITLE = "Shubh Tiwari – Election Strategist & Data Analyst | Barnstorm";
const DESCRIPTION =
  "Shubh Tiwari is an election strategist and data analyst from Bhopal, " +
  "Founder & Director of Barnstorm Co-operations, building Mandata.ai and Ask Sarathi.";

const PROFILES = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shubhspeaks" },
  { label: "X", href: "https://x.com/shubhspeaks" },
  { label: "Instagram", href: "https://www.instagram.com/shubhspeaks" },
  { label: "Threads", href: "https://www.threads.net/@shubhspeaks" },
  { label: "YouTube", href: "https://www.youtube.com/@shubhspeaks" },
  { label: "Facebook", href: "https://www.facebook.com/shubhspeaks" },
];

const OG_IMAGE = SITE + "/images/shubh-tiwari-og.jpg";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": PAGE_URL + "#page",
  url: PAGE_URL,
  name: TITLE,
  isPartOf: { "@id": SITE + "/#org" },
  mainEntity: {
    "@type": "Person",
    "@id": PAGE_URL + "#person",
    name: "Shubh Tiwari",
    givenName: "Shubh",
    familyName: "Tiwari",
    alternateName: ["Shubh Speaks", "shubhspeaks"],
    jobTitle: [
      "Election Strategist & Data Analyst",
      "Founder & Director, Barnstorm Co-operations",
    ],
    description:
      "Shubh Tiwari is an election strategist and data analyst, and the Founder & Director of Barnstorm Co-operations, a political consulting firm based in Bhopal, Madhya Pradesh. Known online as Shubh Speaks, he has worked in elections and political communication for 13+ years. He is building Mandata AI and Ask Sarathi.",
    url: PAGE_URL,
    image: {
      "@type": "ImageObject",
      url: PHOTO_URL,
      width: 960,
      height: 960,
      caption: "Shubh Tiwari, Founder & Director, Barnstorm Co-operations",
    },
    workLocation: {
      "@type": "Place",
      name: "Bhopal, Madhya Pradesh, India",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Unit 5, 6, 7 & 8, 5th Floor, Bansal One, CW-2, Habibganj Railway Station, Zone-II",
        addressLocality: "Bhopal",
        addressRegion: "Madhya Pradesh",
        postalCode: "462016",
        addressCountry: "IN",
      },
    },
    knowsAbout: [
      "Election strategy",
      "Election data analysis",
      "Election campaign management",
      "Constituency management",
      "Political technology",
    ],
    worksFor: {
      "@type": "Organization",
      "@id": SITE + "/#org",
      name: "Barnstorm Co-operations",
      alternateName: "BarnCops",
      legalName: "Barnstorm Coops Private Limited",
      foundingDate: "2019",
      url: SITE + "/",
      sameAs: [
        "https://www.linkedin.com/company/barncops",
        "https://x.com/BarnCops",
        "https://www.instagram.com/barncops",
        "https://zenodo.org/records/24338661",
        "https://atlas.barncops.in/",
        "https://www.wikidata.org/wiki/Q142354673",
      ],
    },
    sameAs: [
      "https://www.linkedin.com/in/shubhspeaks",
      "https://x.com/shubhspeaks",
      "https://www.instagram.com/shubhspeaks",
      "https://www.threads.net/@shubhspeaks",
      "https://www.youtube.com/@shubhspeaks",
      "https://www.facebook.com/shubhspeaks",
      "https://www.wikidata.org/wiki/Q142354713",
      "https://orcid.org/0009-0001-5226-7925",
    ],
    subjectOf: {
      "@type": "NewsArticle",
      headline:
        "कंसल्टेंट कंपनियां सुधार रही नेताओं की इमेज: सर्वे कर बता रहीं किसे कब क्या बोलना है; शिवराज-कमलनाथ भी भांप रहे जनता का मूड",
      datePublished: "2023-08-24",
      author: { "@type": "Person", name: "योगेश पाण्डे" },
      publisher: { "@type": "Organization", name: "Dainik Bhaskar" },
      url: "https://www.bhaskar.com/local/mp/news/election-companies-are-deciding-the-statements-speeches-and-activities-of-the-leaders-131731298.html",
    },
  },
  about: { "@id": PAGE_URL + "#person" },
};

const paperJsonLd = {
  "@context": "https://schema.org",
  "@type": "ScholarlyArticle",
  "@id": "https://doi.org/10.5281/zenodo.24338661",
  name: "Tipping-point swings for the 2027 Indian state assembly elections: a baseline from historical results",
  datePublished: "2026-11-18",
  identifier: "https://doi.org/10.5281/zenodo.24338661",
  url: "https://zenodo.org/records/24338661",
  sameAs: "https://www.wikidata.org/wiki/Q142354697",
  license: "https://creativecommons.org/licenses/by/4.0/",
  author: {
    "@type": "Person",
    "@id": PAGE_URL + "#person",
    name: "Shubh Tiwari",
  },
  publisher: { "@type": "Organization", name: "Zenodo" },
};

export const Route = createFileRoute("/shubh-tiwari")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { name: "author", content: "Shubh Tiwari" },
      { property: "og:type", content: "profile" },
      { property: "og:site_name", content: "Barnstorm Co-operations" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: PAGE_URL },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Shubh Tiwari, Election Strategist & Data Analyst" },
      { property: "profile:first_name", content: "Shubh" },
      { property: "profile:last_name", content: "Tiwari" },
      { property: "profile:username", content: "shubhspeaks" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:site", content: "@BarnCops" },
      { name: "twitter:creator", content: "@shubhspeaks" },
    ],
    links: [
      { rel: "canonical", href: PAGE_URL },
      ...alternateLinks(PAGE_URL),
      ...PROFILES.map((p) => ({ rel: "me", href: p.href })),
    ],
    scripts: [
      jsonLdScript(jsonLd),
      jsonLdScript(paperJsonLd),
      jsonLdScript(breadcrumbJsonLd([["Shubh Tiwari", "/shubh-tiwari"]])),
    ],
  }),
  component: ShubhTiwariPage,
});

function ShubhTiwariPage() {
  return (
    <main>
      <section className="border-b border-border">
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:px-12 md:py-24 lg:grid-cols-12 lg:gap-16">
          <div className="flex justify-center lg:col-span-5">
            <img
              src="/images/shubh-tiwari.jpg"
              alt="Shubh Tiwari"
              width={400}
              height={400}
              loading="eager"
              fetchPriority="high"
              className="h-auto w-full max-w-[400px] rounded-xl border border-border object-cover"
            />
          </div>
          <div className="lg:col-span-7">
            <h1 className="type-section text-fg">Shubh Tiwari</h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Election Strategist &amp; Data Analyst · Founder &amp; Director, Barnstorm Co-operations
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="relative z-10 mx-auto max-w-3xl space-y-6 px-6 py-16 text-sm leading-relaxed text-muted sm:text-base md:px-12 md:py-24">
          <p>
            Shubh Tiwari is an election strategist and data analyst, and the Founder &amp; Director of
            Barnstorm Co-operations, a political consulting firm based in Bhopal, Madhya Pradesh, with
            studios in New Delhi and Hyderabad. Known online as Shubh Speaks, he has worked in elections
            and political communication for 13+ years.
          </p>
          <p>
            Before starting Barnstorm, Shubh was an Associate in the Political Intelligence Unit at
            I-PAC, and served as National Strategic Consultant for a national youth organisation in the 2019
            Lok Sabha election, where he designed and ran the Haath Uthao campaign across 100+
            constituencies. He was also lead consultant for a 2019 Haryana Assembly campaign.
          </p>
          <p>
            He started Barnstorm in 2019 as individual projects, after the general election; the company
            was registered as Barnstorm Coops Private Limited in 2021. Its campaign, field and constituency work now spans 10+ states, 35+ parliamentary constituencies and 200+ assembly segments,
            covering narrative strategy, booth-level voter analysis, war-room management and digital
            campaigns.
          </p>
          <p>
            Shubh is now building two AI products for Indian politics. Mandata.ai is a constituency
            management platform for sitting MPs and MLAs that brings public grievances (Jan-Sunwai),
            citizen outreach, booth data and MPLADS / MLACDS fund tracking into one system, with human
            oversight. Ask Sarathi lets anyone ask about Indian elections in plain English or Hindi,
            with answers computed from every Lok Sabha and Vidhan Sabha result since 1952.
          </p>
          <p>
            His working belief: politics does not end on counting day; governance begins the next
            morning.
          </p>

          <h2 className="type-section pt-6 text-fg">Work</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <Link to="/about" className="text-fg underline-offset-4 hover:underline">
                Barnstorm Co-operations
              </Link>
            </li>
            <li>
              <Link to="/mandata" className="text-fg underline-offset-4 hover:underline">
                Mandata.ai
              </Link>
            </li>
            <li>
              <a
                href="https://atlas.barncops.in/ask-sarathi/"
                className="text-fg underline-offset-4 hover:underline"
              >
                Ask Sarathi
              </a>
            </li>
            <li>
              <Link to="/media" className="text-fg underline-offset-4 hover:underline">
                Media &amp; Appearances
              </Link>
            </li>
          </ul>

          <h2 className="type-section pt-6 text-fg">Find Shubh online</h2>
          <ul className="list-disc space-y-2 pl-5">
            {PROFILES.map((p) => (
              <li key={p.href}>
                <a
                  href={p.href}
                  rel="me noopener"
                  target="_blank"
                  className="text-fg underline-offset-4 hover:underline"
                >
                  {p.label} · @shubhspeaks
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
