export const FIRM = {
  name: "Barnstorm Co-operations",
  short: "Barnstorm",
  legal: "Barnstorm Co-operations",
  product: "Mandata.ai",
  founded: 2019,
  offices: ["New Delhi", "Bhopal", "Hyderabad"],
  operators: 48,
  states: "10+",
  pcs: "35+",
  acs: "200+",
  voters: "90M+",
  votersFull: "90,000,000+",
} as const;

/** Must match /roster, /contact, the Organization JSON-LD and the Google Business Profile character for character. */
export const BHOPAL_ADDRESS_TEXT =
  "Unit 5, 6, 7 & 8, 5th Floor, Bansal One, CW-2, Habibganj Railway Station, Zone-II, Bhopal 462016, Madhya Pradesh, India";

export const BHOPAL_POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "Unit 5, 6, 7 & 8, 5th Floor, Bansal One, CW-2, Habibganj Railway Station, Zone-II",
  addressLocality: "Bhopal",
  addressRegion: "Madhya Pradesh",
  postalCode: "462016",
  addressCountry: "IN",
} as const;

export const SOCIAL = [
  {
    id: "x",
    labelKey: "socialX" as const,
    href: "https://x.com/BarnCops",
  },
  {
    id: "linkedin",
    labelKey: "socialLinkedin" as const,
    href: "https://www.linkedin.com/company/barncops",
  },
  {
    id: "instagram",
    labelKey: "socialInstagram" as const,
    href: "https://www.instagram.com/barncops",
  },
] as const;


export const IMPACT = [
  { n: "90,000,000+", labelKey: "statVoters" as const },
  { n: "200+", labelKey: "statAcsEngineered" as const },
  { n: "35+", labelKey: "statPcsSecured" as const },
  { n: "10+", labelKey: "statStatesMastered" as const },
] as const;

export const PRINCIPLES = [
  {
    title: "Strategy must match the booth sheet",
    body: "Strategy that cannot be located on a booth sheet is a speech. We write both, but we do not confuse them.",
  },
  {
    title: "MPs and MLAs are a different animal",
    body: "Campaigns end, but governing continues. The same booth-wise record that identifies persuadable booths can also track Jan-Sunwai grievances and MPLADS files.",
  },
  {
    title: "Data supports decisions; people make them",
    body: "A briefing is useful when a booth agent can argue with it. Ours are designed to be contradicted, then updated that night.",
  },
  {
    title: "The work is the credential",
    body: "We work with parties and leaders across the spectrum, and we put the actual booth and constituency record on the table.",
  },
] as const;

export const OFFICES = [
  {
    city: "New Delhi",
    role: "National advisory & Mandata.ai",
    address: "Lodhi Road studio",
  },
  {
    city: "Bhopal",
    role: "Central & field systems",
    address: "Bansal One, Habibganj Railway Station, Bhopal 462016",
  },
  {
    city: "Hyderabad",
    role: "South & product engineering",
    address: "Banjara Hills studio",
  },
] as const;
