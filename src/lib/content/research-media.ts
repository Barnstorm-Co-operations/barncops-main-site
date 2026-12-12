const ZENODO_RECORD = "https://zenodo.org/records/24338661";

type Link = { label: string; href: string };
type ResearchCard = { id: string; title: string; body: string; links: readonly Link[] };
type MediaRow = { id: string; date: string; text: string; href: string };

/** Oldest first. Dainik Bhaskar sits in date order with the Daily Line rows and is styled the same. */
const MEDIA_LINKS = {
  bhaskar:
    "https://www.bhaskar.com/local/mp/news/election-companies-are-deciding-the-statements-speeches-and-activities-of-the-leaders-131731298.html",
  modiPlan: "https://www.youtube.com/watch?v=mh2seWrZQIg",
  cmFace: "https://www.youtube.com/watch?v=SsndLPKVebk",
  mpCg15: "https://www.youtube.com/watch?v=5tnBJxqOPVc",
  mpCg17: "https://www.youtube.com/watch?v=5LZm934v1Mw",
} as const;

/** Rows shown on /about: the Bhaskar piece, the earliest and the latest Daily Line debate. */
export const ABOUT_MEDIA_ROWS: readonly string[] = ["bhaskar", "modiPlan", "mpCg17"];

type ResearchMediaCopy = {
  kicker: string;
  title: string;
  mediaTitle: string;
  seeAll: string;
  research: readonly ResearchCard[];
  media: readonly MediaRow[];
};

export const RESEARCH_MEDIA: { en: ResearchMediaCopy; hi: ResearchMediaCopy } = {
  en: {
    kicker: "Research & media",
    title: "Our research and media appearances",
    mediaTitle: "Media appearances, 2023",
    seeAll: "See all media appearances →",
    research: [
      {
        id: "delimitation",
        title: "Delimitation Act 2026: 21-state ratification tracker and seat analysis",
        body: "The Constitution (107th Amendment) Act, 2026 and the Delimitation Act, 2026 were notified on 12 Dec 2026 after President Droupadi Murmu gave assent. As of 12 Dec 2026, 21 of 28 states ratified the amendment; Kerala rejected it. The tracker has a state-by-state table with decision dates, Lok Sabha and assembly seat calculations, and a Hindi version.",
        links: [
          { label: "Read the tracker →", href: "https://atlas.barncops.in/delimitation/bill-2026/" },
          { label: "हिंदी में →", href: "https://atlas.barncops.in/hi/delimitation/" },
        ],
      },
      {
        id: "zenodo",
        title:
          "Tipping-point swings for the 2027 Indian state assembly elections: a baseline from historical results",
        body: "Research paper by Shubh Tiwari, published on Zenodo on 18 Nov 2026 (CC BY 4.0). It includes the paper (PDF) and the data (CSV).",
        links: [
          { label: "Read on Zenodo →", href: ZENODO_RECORD },
          {
            label: "Download PDF →",
            href: ZENODO_RECORD + "/files/Tiwari_2026_tipping-point-swings-2027.pdf?download=1",
          },
          { label: "DOI: 10.5281/zenodo.24338661", href: "https://doi.org/10.5281/zenodo.24338661" },
        ],
      },
      {
        id: "atlas",
        title: "Barnstorm Election Atlas: every Lok Sabha and Vidhan Sabha result since 1952",
        body: "Constituency-level results with swing, fortress and bellwether analysis, and leader careers. Sources: Election Commission of India statistical reports and the Trivedi Centre for Political Data (TCPD), Ashoka University.",
        links: [{ label: "Open the Barnstorm Election Atlas →", href: "https://atlas.barncops.in/" }],
      },
    ],
    media: [
      {
        id: "bhaskar",
        date: "24 August 2023",
        text: "Dainik Bhaskar: \"कंसल्टेंट कंपनियां सुधार रही नेताओं की इमेज\". Shubh Tiwari quoted on sentiment analysis.",
        href: MEDIA_LINKS.bhaskar,
      },
      {
        id: "modiPlan",
        date: "26 September 2023",
        text: "Daily Line debate (guest): \"Loksabha Election 2024 से पहले PM Modi का प्लान MP\"",
        href: MEDIA_LINKS.modiPlan,
      },
      {
        id: "cmFace",
        date: "16 October 2023",
        text: "Daily Line debate (guest): \"Madhya Pradesh और Rajasthan में CM Face पर फंसा पेंच,टेंशन में BJP-Congress?\"",
        href: MEDIA_LINKS.cmFace,
      },
      {
        id: "mpCg15",
        date: "15 November 2023",
        text: "Daily Line debate (guest): \"Assembly election 2023 | मध्यप्रदेश और छत्तीसगढ़ मे किसकी बनेगी सरकार\"",
        href: MEDIA_LINKS.mpCg15,
      },
      {
        id: "mpCg17",
        date: "17 November 2023",
        text: "Daily Line debate (guest): \"Assembly Election 2023: Madhya Pradesh-Chhattisgarh Election में किसकी सरकार ?\"",
        href: MEDIA_LINKS.mpCg17,
      },
    ],
  },
  hi: {
    kicker: "शोध और मीडिया",
    title: "शोध और मीडिया में हमारी उपस्थिति",
    mediaTitle: "मीडिया में उपस्थिति, 2023",
    seeAll: "मीडिया में सभी उपस्थितियाँ देखें →",
    research: [
      {
        id: "delimitation",
        title: "परिसीमन अधिनियम 2026: 21 राज्यों के अनुसमर्थन का ट्रैकर और सीट विश्लेषण",
        body: "राष्ट्रपति द्रौपदी मुर्मू की स्वीकृति के बाद संविधान (107वाँ संशोधन) अधिनियम, 2026 और परिसीमन अधिनियम, 2026 को 12 दिसंबर 2026 को अधिसूचित किया गया। 12 दिसंबर 2026 तक 28 में से 21 राज्यों ने संशोधन का अनुसमर्थन किया; केरल ने इसे अस्वीकार किया। ट्रैकर में राज्य-वार तालिका, निर्णय की तारीखें, लोकसभा और विधानसभा सीटों की गणना, और हिंदी संस्करण है।",
        links: [
          { label: "ट्रैकर पढ़ें →", href: "https://atlas.barncops.in/delimitation/bill-2026/" },
          { label: "हिंदी में →", href: "https://atlas.barncops.in/hi/delimitation/" },
        ],
      },
      {
        id: "zenodo",
        title:
          "Tipping-point swings for the 2027 Indian state assembly elections: a baseline from historical results",
        body: "शुभ तिवारी का शोध-पत्र, 18 नवंबर 2026 को Zenodo पर प्रकाशित (CC BY 4.0)। इसमें शोध-पत्र (PDF) और डेटा (CSV) दोनों हैं।",
        links: [
          { label: "Zenodo पर पढ़ें →", href: ZENODO_RECORD },
          {
            label: "PDF डाउनलोड करें →",
            href: ZENODO_RECORD + "/files/Tiwari_2026_tipping-point-swings-2027.pdf?download=1",
          },
          { label: "DOI: 10.5281/zenodo.24338661", href: "https://doi.org/10.5281/zenodo.24338661" },
        ],
      },
      {
        id: "atlas",
        title: "Barnstorm Election Atlas: 1952 से हर लोकसभा और विधानसभा नतीजा",
        body: "क्षेत्र-स्तर के नतीजे, स्विंग, गढ़ और बेलवेदर विश्लेषण, और नेताओं का चुनावी सफ़र। स्रोत: भारत निर्वाचन आयोग की सांख्यिकीय रिपोर्टें और त्रिवेदी सेंटर फ़ॉर पॉलिटिकल डेटा (TCPD), अशोका विश्वविद्यालय।",
        links: [{ label: "Barnstorm Election Atlas खोलें →", href: "https://atlas.barncops.in/" }],
      },
    ],
    media: [
      {
        id: "bhaskar",
        date: "24 अगस्त 2023",
        text: "दैनिक भास्कर: \"कंसल्टेंट कंपनियां सुधार रही नेताओं की इमेज\"। सेंटिमेंट एनालिसिस पर शुभ तिवारी की टिप्पणी।",
        href: MEDIA_LINKS.bhaskar,
      },
      {
        id: "modiPlan",
        date: "26 सितंबर 2023",
        text: "डेली लाइन डिबेट (अतिथि): \"Loksabha Election 2024 से पहले PM Modi का प्लान MP\"",
        href: MEDIA_LINKS.modiPlan,
      },
      {
        id: "cmFace",
        date: "16 अक्टूबर 2023",
        text: "डेली लाइन डिबेट (अतिथि): \"Madhya Pradesh और Rajasthan में CM Face पर फंसा पेंच,टेंशन में BJP-Congress?\"",
        href: MEDIA_LINKS.cmFace,
      },
      {
        id: "mpCg15",
        date: "15 नवंबर 2023",
        text: "डेली लाइन डिबेट (अतिथि): \"Assembly election 2023 | मध्यप्रदेश और छत्तीसगढ़ मे किसकी बनेगी सरकार\"",
        href: MEDIA_LINKS.mpCg15,
      },
      {
        id: "mpCg17",
        date: "17 नवंबर 2023",
        text: "डेली लाइन डिबेट (अतिथि): \"Assembly Election 2023: Madhya Pradesh-Chhattisgarh Election में किसकी सरकार ?\"",
        href: MEDIA_LINKS.mpCg17,
      },
    ],
  },
};
