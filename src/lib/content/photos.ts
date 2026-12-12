export type Photo = {
  /** Path without extension. The largest file is `${src}.{webp,jpg}`; smaller ones add `-${width}`. */
  src: string;
  widths: readonly number[];
  /** Largest exported size, which is also the display cap. */
  width: number;
  height: number;
  alt: string;
  caption: { en: string; hi: string };
};

export const PHOTOS = {
  kalahandi: {
    src: "/images/field/field-kalahandi-2019",
    widths: [480, 900],
    width: 900,
    height: 675,
    alt: "Barnstorm Co-operations founder Shubh Tiwari speaking with voters during a field listening session in Kalahandi, Odisha in 2019",
    caption: {
      en: "Constituency listening session, Kalahandi, Odisha · 2019",
      hi: "क्षेत्रीय जनसंवाद सत्र, कालाहांडी, ओडिशा · 2019",
    },
  },
  kalahandiCard: {
    src: "/images/field/field-kalahandi-2019-card",
    widths: [480, 900],
    width: 900,
    height: 600,
    alt: "Barnstorm Co-operations founder Shubh Tiwari speaking with voters during a field listening session in Kalahandi, Odisha in 2019",
    caption: {
      en: "Constituency listening session, Kalahandi, Odisha · 2019",
      hi: "क्षेत्रीय जनसंवाद सत्र, कालाहांडी, ओडिशा · 2019",
    },
  },
  womenVoters: {
    src: "/images/field/field-women-voters-odisha-2019-card",
    widths: [480, 804],
    width: 804,
    height: 536,
    alt: "Field outreach session listening to rural women voters in Odisha, 2019",
    caption: {
      en: "Voter outreach with women in rural Odisha · 2019",
      hi: "ग्रामीण ओडिशा में महिला मतदाताओं से संवाद · 2019",
    },
  },
  nabarangpur: {
    src: "/images/field/field-nabarangpur-2019-card",
    widths: [480, 612],
    width: 612,
    height: 408,
    alt: "Shubh Tiwari with local residents during election field work in Nabarangpur, Odisha in 2019",
    caption: {
      en: "Constituency field work, Nabarangpur, Odisha · 2019",
      hi: "क्षेत्र में फ़ील्ड कार्य, नबरंगपुर, ओडिशा · 2019",
    },
  },
  briefingShivraj: {
    src: "/images/field/briefing-shivraj-mp",
    widths: [480, 900],
    width: 900,
    height: 675,
    alt: "Barnstorm Co-operations team member briefing Shivraj Singh Chouhan in Madhya Pradesh",
    caption: {
      en: "Campaign briefing with Shivraj Singh Chouhan, Madhya Pradesh",
      hi: "शिवराज सिंह चौहान के साथ अभियान ब्रीफ़िंग, मध्य प्रदेश",
    },
  },
  smmTeam: {
    src: "/images/team/team-smm-jk-haryana-2024",
    widths: [480, 900],
    width: 900,
    height: 395,
    alt: "Barnstorm Co-operations political social media team for the 2024 Jammu & Kashmir and Haryana assembly elections",
    caption: {
      en: "Social media team — Jammu & Kashmir and Haryana Assembly Elections · 2024",
      hi: "सोशल मीडिया टीम — जम्मू-कश्मीर और हरियाणा विधानसभा चुनाव · 2024",
    },
  },
  smmTrainingMumbai: {
    src: "/images/team/smm-training-mumbai-2019",
    widths: [420],
    width: 420,
    height: 315,
    alt: "Two-day political social media training workshop for a state team in Mumbai, 2019",
    caption: {
      en: "Two-day state social media training workshop, Mumbai · 2019",
      hi: "दो दिवसीय राज्य सोशल मीडिया प्रशिक्षण कार्यशाला, मुंबई · 2019",
    },
  },
  panipatTeam: {
    src: "/images/team/panipat-team-2019",
    widths: [480, 726],
    width: 726,
    height: 408,
    alt: "Shubh Tiwari and campaign team with MLA Parmod Kumar Vij after the 2019 Haryana Assembly Election in Panipat City",
    caption: {
      en: "Campaign team after Haryana Assembly Election, Panipat City · 2019",
      hi: "हरियाणा विधानसभा चुनाव के बाद अभियान टीम, पानीपत सिटी · 2019",
    },
  },
  panipatPi: {
    src: "/images/team/panipat-pi-meeting-2022",
    widths: [380],
    width: 380,
    height: 214,
    alt: "Political Intelligence meeting with MLA Parmod Kumar Vij and constituency team in Panipat City, 2022",
    caption: {
      en: "Political Intelligence (PI) meeting with MLA Parmod Kumar Vij and constituency team, Panipat City · 2022",
      hi: "विधायक परमोद कुमार विज और क्षेत्रीय टीम के साथ पॉलिटिकल इंटेलिजेंस (PI) बैठक, पानीपत सिटी · 2022",
    },
  },
  rahulTeam: {
    src: "/images/team/campaign-team-rahul-2019",
    widths: [400],
    width: 400,
    height: 200,
    alt: "Campaign team members gathered for a group photo on the front steps of an office building",
    caption: {
      en: "National campaign team with Rahul Gandhi · 2019 Lok Sabha Election",
      hi: "राहुल गांधी के साथ राष्ट्रीय अभियान टीम · 2019 लोकसभा चुनाव",
    },
  },
  tharoorCwc: {
    src: "/images/team/cwc-shashi-tharoor-2019",
    widths: [400],
    width: 400,
    height: 200,
    alt: "Dr. Shashi Tharoor in conversation with a group of men outdoors in New Delhi",
    caption: {
      en: "With Dr. Shashi Tharoor after CWC meeting, New Delhi · Dec 2019",
      hi: "CWC बैठक के बाद डॉ. शशि थरूर के साथ, नई दिल्ली · दिसंबर 2019",
    },
  },
} as const satisfies Record<string, Photo>;

export const PHOTO_SECTIONS = {
  en: {
    groundKicker: "Field work",
    groundTitle: "On the ground",
    multiCycleKicker: "Haryana",
    multiCycleTitle: "Years of constituency work, Panipat City",
    crossPartyKicker: "Campaign history",
    crossPartyTitle: "National campaign work",
    teamKicker: "The team",
    teamTitle: "People on our campaigns",
  },
  hi: {
    groundKicker: "फ़ील्ड कार्य",
    groundTitle: "ज़मीन पर",
    multiCycleKicker: "हरियाणा",
    multiCycleTitle: "पानीपत सिटी में वर्षों का क्षेत्रीय काम",
    crossPartyKicker: "अभियान इतिहास",
    crossPartyTitle: "राष्ट्रीय अभियानों में काम",
    teamKicker: "टीम",
    teamTitle: "हमारे अभियानों के लोग",
  },
};
