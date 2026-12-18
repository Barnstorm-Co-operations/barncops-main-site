export const SERVICE_PAGES = [
  { to: "/political-consulting", label: "Political consulting" },
  { to: "/election-campaign-management", label: "Election campaign management" },
  { to: "/political-social-media-management", label: "Political social media management" },
  { to: "/booth-management", label: "Booth management" },
  { to: "/political-intelligence", label: "Political intelligence" },
  { to: "/election-war-room", label: "Election war room" },
  { to: "/advisory", label: "Advisory" },
] as const;

/** Services ▾ — only pages that return 200 today. Add Bhopal / CMS when those routes ship. */
export const SERVICES_NAV = [...SERVICE_PAGES] as const;

export const MANDATA_NAV = {
  to: "/mandata",
  labelKey: "mandataNav",
  href: "https://www.barncops.in/mandata",
} as const;

/** Mirrors https://atlas.barncops.in/sitemaps/upcoming.xml. */
export const ATLAS_2027 = [
  { href: "https://atlas.barncops.in/upcoming/uttar-pradesh-2027/", label: "Uttar Pradesh 2027" },
  { href: "https://atlas.barncops.in/upcoming/punjab-2027/", label: "Punjab 2027" },
  { href: "https://atlas.barncops.in/upcoming/uttarakhand-2027/", label: "Uttarakhand 2027" },
  { href: "https://atlas.barncops.in/upcoming/goa-2027/", label: "Goa 2027" },
  { href: "https://atlas.barncops.in/upcoming/manipur-2027/", label: "Manipur 2027" },
  { href: "https://atlas.barncops.in/upcoming/himachal-pradesh-2027/", label: "Himachal Pradesh 2027" },
  { href: "https://atlas.barncops.in/upcoming/gujarat-2027/", label: "Gujarat 2027" },
] as const;

export const ATLAS_NAV = [
  { href: "https://atlas.barncops.in/elections/", label: "Barnstorm Election Atlas" },
  { href: "https://atlas.barncops.in/upcoming/", label: "2027 elections" },
  { href: "https://www.barncops.in/delimitation", label: "Delimitation 2026 hub" },
  { href: "https://atlas.barncops.in/delimitation/bill-2026/", label: "Delimitation Bill 2026 tracker" },
  { href: "https://atlas.barncops.in/ask-sarathi/", label: "Ask Sarathi" },
] as const;

export const ATLAS_DELIMITATION = {
  href: "https://www.barncops.in/delimitation",
  label: "Delimitation 2026",
} as const;

export const ATLAS_DELIMITATION_BILL = {
  href: "https://atlas.barncops.in/delimitation/bill-2026/",
  label: "Delimitation Bill 2026 tracker",
} as const;

export const COMPANY_NAV = [
  { to: "/about", label: "The Agency" },
  { to: "/work", label: "The Mandates" },
  { to: "/track-record", label: "Track record" },
  { to: "/governance", label: "Governance" },
  { to: "/media", label: "Media" },
  { to: "/shubh-tiwari", label: "Founder: Shubh Tiwari" },
  { to: "/contact", label: "Contact" },
] as const;

export const FOOTER_NAV = {
  services: SERVICE_PAGES,
  mandata: [
    { to: "/mandata", label: "Mandata AI" },
    { to: "/console", label: "Live console" },
  ],
  atlas: [
    { href: "https://atlas.barncops.in/elections/", label: "Barnstorm Election Atlas" },
    { href: "https://atlas.barncops.in/ask-sarathi/", label: "Ask Sarathi" },
    { href: "https://atlas.barncops.in/lok-sabha/2024/", label: "Lok Sabha 2024 results" },
    { href: "https://atlas.barncops.in/lok-sabha/2024/party-wise/", label: "2024 party-wise seats" },
    { href: "https://atlas.barncops.in/lok-sabha/2024/state-wise/", label: "2024 state-wise results" },
    { href: "https://atlas.barncops.in/vidhan-sabha/", label: "Vidhan Sabha results" },
    { href: "https://www.barncops.in/delimitation", label: "Delimitation 2026 hub" },
    { href: "https://atlas.barncops.in/delimitation/", label: "Delimitation data (Atlas)" },
    { href: "https://atlas.barncops.in/delimitation/bill-2026/", label: "Delimitation Bill 2026 tracker" },
  ],
  company: [
    { to: "/about", label: "The Agency" },
    { to: "/work", label: "The Mandates" },
    { to: "/track-record", label: "Track record" },
    { to: "/governance", label: "Governance" },
    { to: "/insights", label: "Insights" },
    { to: "/media", label: "Media" },
    { to: "/shubh-tiwari", label: "Founder: Shubh Tiwari" },
    { to: "/roster", label: "The Roster" },
    { to: "/contact", label: "Start a brief" },
  ],
  legal: [
    { to: "/privacy", labelKey: "privacy" as const },
    { to: "/terms", labelKey: "terms" as const },
  ],
} as const;
