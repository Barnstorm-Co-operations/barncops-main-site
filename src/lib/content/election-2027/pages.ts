import { ORIGIN, absoluteUrl, jsonLdScript } from "../../seo";
import {
  ELECTION_2027,
  PUBLISH_DATE,
  announcementDateDisplay,
  countingDateDisplay,
  expectedAnnouncement,
  modelCodeStartDisplay,
  scheduleStatusLine,
  stateScheduleStatus,
  upCandidateLists,
  upSchedulePhases,
} from "./data";

export const ELECTION_2027_ROBOTS = "index, follow";
export const ELECTION_2027_OG_IMAGE = "https://www.barncops.in/images/shubh-tiwari-og.jpg";

export type ElectionTable = {
  head: string[];
  align: ("left" | "right")[];
  rows: string[][];
};

export type ElectionBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[]; enquiry?: boolean }
  | { type: "table"; table: ElectionTable; caption: string };

export type ElectionFaq = { q: string; a: string };

export type ElectionSection = {
  id: string;
  heading: string;
  blocks: ElectionBlock[];
  faqs?: ElectionFaq[];
};

export type ElectionPageCopy = {
  path: string;
  title: string;
  description: string;
  h1: string;
  kicker: string;
  byline: string;
  ogLocale: string;
  htmlLang?: "hi";
  intro: ElectionBlock[];
  sections: ElectionSection[];
  faqs: ElectionFaq[];
};

const d = ELECTION_2027;

function p(text: string): ElectionBlock {
  return { type: "p", text };
}

function ul(items: string[], enquiry = false): ElectionBlock {
  return { type: "ul", items, enquiry };
}

function table(caption: string, head: string[], align: ("left" | "right")[], rows: string[][]): ElectionBlock {
  return { type: "table", caption, table: { head, align, rows } };
}

function faqPlain(items: ElectionFaq[]) {
  return items.map((item) => ({
    q: item.q,
    a: item.a.replace(/\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g, (_, bold: string | undefined, label: string | undefined) => bold ?? label ?? ""),
  }));
}

function articleJsonLd(opts: {
  path: string;
  headline: string;
  description: string;
  inLanguage: string;
  about: string[];
  citation?: string[];
}) {
  return {
    "@type": "Article",
    "@id": `${absoluteUrl(opts.path)}#article`,
    headline: opts.headline,
    description: opts.description,
    datePublished: PUBLISH_DATE,
    dateModified: d.updated,
    inLanguage: opts.inLanguage,
    mainEntityOfPage: absoluteUrl(opts.path),
    author: { "@type": "Person", name: "Shubh Tiwari", url: `${ORIGIN}/shubh-tiwari` },
    publisher: { "@type": "Organization", name: "Barnstorm Co-operations", url: `${ORIGIN}/` },
    ...(opts.citation ? { citation: opts.citation } : {}),
    about: opts.about,
  };
}

function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

function faqJsonLd(items: ElectionFaq[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqPlain(items).map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

function hubIntro(): ElectionBlock[] {
  const expected = expectedAnnouncement("en");
  const status = expected
    ? `**${d.schedule.status.en}** ${expected} Assembly elections are due in seven states in 2027: Uttar Pradesh, Punjab, Uttarakhand, Goa and Manipur in early 2027, and Gujarat and Himachal Pradesh later in 2027.`
    : `**${d.schedule.status.en}** Assembly elections are due in seven states in 2027: Uttar Pradesh, Punjab, Uttarakhand, Goa and Manipur in early 2027, and Gujarat and Himachal Pradesh later in 2027.`;
  const blocks: ElectionBlock[] = [p(status)];
  if (d.schedule.announced) {
    blocks.push(p(`**Schedule announced on ${announcementDateDisplay("en")}.**`));
    blocks.push(
      table(
        "Announced 2027 assembly election schedule",
        ["State", "Phase", "Polling date"],
        ["left", "left", "left"],
        d.schedule.phases.map((phase) => [phase.state, phase.phase, phase.poll_date]),
      ),
    );
    blocks.push(
      p(
        `Counting: ${countingDateDisplay("en")}. Model Code of Conduct in force from ${modelCodeStartDisplay("en")}.`,
      ),
    );
  }
  return blocks;
}

function hindiIntro(): ElectionBlock[] {
  const expected = expectedAnnouncement("hi");
  const outlook = d.schedule.announced ? "" : " चुनाव फरवरी–मार्च 2027 में होने की उम्मीद है।";
  const status = expected
    ? `**${d.schedule.status.hi}** ${expected} उत्तर प्रदेश विधानसभा का कार्यकाल 22 मई 2027 को पूरा होगा, इसलिए चुनाव उससे पहले होने हैं।${outlook}`
    : `**${d.schedule.status.hi}** उत्तर प्रदेश विधानसभा का कार्यकाल 22 मई 2027 को पूरा होगा, इसलिए चुनाव उससे पहले होने हैं।${outlook}`;
  const blocks: ElectionBlock[] = [p(status)];
  if (d.schedule.announced) {
    blocks.push(p(`**चुनाव कार्यक्रम का ऐलान ${announcementDateDisplay("hi")} को हुआ।**`));
    blocks.push(
      table(
        "उत्तर प्रदेश चुनाव कार्यक्रम",
        ["चरण", "मतदान की तारीख", "उत्तर प्रदेश की सीटें"],
        ["left", "left", "left"],
        upSchedulePhases().map((phase) => [
          phase.phase_hi || phase.phase,
          phase.poll_date_hi || phase.poll_date,
          String(phase.seats ?? ""),
        ]),
      ),
    );
    blocks.push(
      p(`मतगणना: ${countingDateDisplay("hi")}। आदर्श आचार संहिता ${modelCodeStartDisplay("hi")} से लागू।`),
    );
  }
  return blocks;
}

const MARGINAL_FAQS: ElectionFaq[] = [
  {
    q: "How many assembly seats were won by under 5 points in 2022 in the four early-2027 states?",
    a: "181 of the 630 seats in Uttar Pradesh, Punjab, Uttarakhand and Goa, or 28.7%. 63 were won by under 2 points.",
  },
  {
    q: "How many seats in Uttar Pradesh were won by under 5 points in 2022?",
    a: "131 of 403, including 46 won by under 2 points.",
  },
  {
    q: "How often did close seats change party?",
    a: "Across 2012 to 2022 in these four states, 74.5% of seats won by under 5 points went to a different party at the next election, against 27.8% of seats won by 20 points or more.",
  },
  {
    q: "When are the 2027 assembly elections?",
    a: `${d.schedule.status.en} See [Assembly elections 2027: dates, states and schedule](/2027-assembly-elections).`,
  },
];

function hubFaqs(): ElectionFaq[] {
  return [
    {
      q: "When is the assembly election 2027?",
      a: scheduleStatusLine("en"),
    },
    {
      q: "Which states have assembly elections in 2027?",
      a: "Seven states: Uttar Pradesh, Punjab, Uttarakhand, Goa and Manipur in early 2027, and Gujarat and Himachal Pradesh later in 2027.",
    },
    {
      q: "When does the Uttar Pradesh assembly's term end?",
      a: "22 May 2027.",
    },
    {
      q: "When will the final voter list be published?",
      a: `The final electoral rolls for the five early-2027 states are due on ${d.voter_rolls.final_roll_display.en}.`,
    },
    {
      q: "When does the Model Code of Conduct start?",
      a: "It comes into force as soon as the Election Commission announces the election schedule.",
    },
  ];
}

function hindiFaqs(): ElectionFaq[] {
  const expected = expectedAnnouncement("hi");
  const outlook = d.schedule.announced ? "" : " चुनाव फरवरी–मार्च 2027 में होने की उम्मीद है।";
  const when = expected
    ? `${d.schedule.status.hi} ${expected}${outlook}`
    : `${d.schedule.status.hi}${outlook}`;
  return [
    { q: "यूपी विधानसभा चुनाव 2027 कब होगा?", a: when },
    { q: "उत्तर प्रदेश विधानसभा में कितनी सीटें हैं?", a: "403 सीटें। बहुमत के लिए 202 सीटें चाहिए।" },
    { q: "2022 में उत्तर प्रदेश में किसने कितनी सीटें जीतीं?", a: "भाजपा ने 255 और समाजवादी पार्टी ने 111 सीटें जीतीं।" },
    {
      q: "यूपी की अंतिम मतदाता सूची कब आएगी?",
      a: `उत्तर प्रदेश के मुख्य निर्वाचन अधिकारी के अनुसार अंतिम मतदाता सूची ${d.voter_rolls.final_roll_display.hi} को प्रकाशित होगी।`,
    },
    { q: "आदर्श आचार संहिता कब से लागू होती है?", a: "चुनाव आयोग द्वारा चुनाव कार्यक्रम की घोषणा के साथ ही।" },
  ];
}

export const MARGINAL_SEATS_PAGE: ElectionPageCopy = {
  path: "/2027-assembly-elections-marginal-seats",
  title: "Marginal Seats in the 2027 Assembly Elections | BarnCops",
  description:
    "181 of 630 assembly seats in UP, Punjab, Uttarakhand and Goa were won by under 5 points in 2022. 131 are in UP. Close-seat tables for 2027.",
  h1: "Marginal seats in the 2027 assembly elections",
  kicker: "Assembly elections 2027",
  byline: `Updated ${d.updated_display.en} · By [Shubh Tiwari](/shubh-tiwari), Founder, Barnstorm Co-operations`,
  ogLocale: "en_IN",
  intro: [
    p(
      "In 2022, 181 of the 630 assembly seats in Uttar Pradesh, Punjab, Uttarakhand and Goa were won by less than 5 percentage points. That is 28.7% of the seats. 63 of them were won by less than 2 points. Uttar Pradesh alone had 131 of these seats. All four states elect new assemblies in early 2027.",
    ),
    p(
      "The figures come from Barnstorm's working paper [Marginal Seats in the 2027 Assembly Elections](https://doi.org/10.5281/zenodo.25235620) (Shubh Tiwari, 15 December 2026), which uses Election Commission of India results. The paper describes past results. It is not a forecast.",
    ),
    p(
      "For election dates, the schedule and candidate lists, see [Assembly elections 2027: dates, states and schedule](/2027-assembly-elections).",
    ),
  ],
  sections: [
    {
      id: "how-close-the-2022-elections-were",
      heading: "How close the 2022 elections were",
      blocks: [
        p(
          "A margin here is the winner's vote share minus the runner-up's vote share, in percentage points of valid votes. A marginal seat is one won by under 5 points.",
        ),
        table(
          "How close the 2022 elections were",
          [
            "State",
            "Seats",
            "Won by under 2 points",
            "Won by 2 to 5 points",
            "Won by under 5 points, 2022",
            "Share under 5 points, 2022",
            "Median margin, 2022",
            "Under 5 points in 2012",
            "Under 5 points in 2017",
          ],
          ["left", "right", "right", "right", "right", "right", "right", "right", "right"],
          [
            ["Uttar Pradesh", "403", "46", "85", "131", "32.5%", "8.9", "168", "78"],
            ["Punjab", "117", "6", "18", "24", "20.5%", "15.6", "52", "31"],
            ["Uttarakhand", "70", "6", "9", "15", "21.4%", "10.8", "25", "19"],
            ["Goa", "40", "5", "6", "11", "27.5%", "8.6", "1", "7"],
            ["All four", "630", "63", "118", "181", "28.7%", "9.8", "246", "135"],
          ],
        ),
        p("Source: Tiwari (2026), Marginal Seats in the 2027 Assembly Elections, Table 2."),
        p(
          "Uttar Pradesh has more marginal seats than the other three states together: 131 under 5 points, of which 46 were under 2 points. The UP count was 168 in 2012, fell to 78 in 2017, and rose to 131 in 2022. Goa has the second-highest share, 11 of 40 seats (27.5%). Punjab has the widest margins, with a median of 15.6 points.",
        ),
      ],
    },
    {
      id: "the-closest-seats-in-2022",
      heading: "The closest seats in 2022",
      blocks: [
        table(
          "The closest seats in 2022",
          ["State", "Constituency", "Winner", "Runner-up", "Margin (votes)", "Margin (points)"],
          ["left", "left", "left", "left", "right", "right"],
          [
            ["Uttar Pradesh", "Dhampur", "BJP", "SP", "203", "0.1"],
            ["Uttar Pradesh", "Kursi", "BJP", "SP", "217", "0.1"],
            ["Uttar Pradesh", "Chandpur", "SP", "BJP", "234", "0.1"],
            ["Punjab", "Jalandhar Central", "AAP", "INC", "247", "0.2"],
            ["Punjab", "Dera Baba Nanak", "INC", "SAD", "466", "0.3"],
            ["Punjab", "Dina Nagar (SC)", "INC", "AAP", "1,131", "0.8"],
            ["Uttarakhand", "Almora", "INC", "BJP", "127", "0.2"],
            ["Uttarakhand", "Dwarahat", "INC", "BJP", "182", "0.4"],
            ["Uttarakhand", "Srinagar", "BJP", "INC", "587", "0.9"],
            ["Goa", "St. Andre", "RGP", "BJP", "76", "0.5"],
            ["Goa", "Ponda", "BJP", "MAG", "77", "0.3"],
            ["Goa", "Velim", "AAP", "INC", "169", "0.7"],
          ],
        ),
        p("Source: Tiwari (2026), Table 3. Margin in votes as published by the ECI."),
      ],
    },
    {
      id: "who-fought-the-close-seats-in-uttar-pradesh",
      heading: "Who fought the close seats in Uttar Pradesh",
      blocks: [
        p(
          "In Uttar Pradesh, 100 of the 131 seats won by under 5 points were contests between the BJP and the Samajwadi Party, and so were 36 of the 46 seats won by under 2 points. Another 12 close seats were won by Apna Dal (Sonelal) or the NISHAD Party against the Samajwadi Party. A further 16 were BJP against the Rashtriya Lok Dal (11) or the Suheldev Bharatiya Samaj Party (5).",
        ),
        p(
          "Alliances have changed since 2022. The Rashtriya Lok Dal and the Suheldev Bharatiya Samaj Party fought 2022 with the Samajwadi Party and are now with the BJP in the NDA. On today's alliance lines, those 16 seats would no longer be contests between the two main camps. Some close 2022 contests will not be repeated in the same form in 2027.",
        ),
        p(
          "In Uttarakhand, 12 of the 15 close seats were BJP against Congress. In Punjab, the close seats were spread across AAP against Congress (10), Congress against the Shiromani Akali Dal (7), and other pairs.",
        ),
      ],
    },
    {
      id: "close-seats-changed-hands-more-often",
      heading: "Close seats changed hands more often",
      blocks: [
        p(
          "The paper follows every seat in these four states across two transitions, 2012 to 2017 and 2017 to 2022, which gives 1,260 seat transitions.",
        ),
        table(
          "Close seats changed hands more often",
          ["Margin at the previous election", "Seat transitions", "Changed party at the next election"],
          ["left", "right", "right"],
          [
            ["Under 2 points", "167", "72.5%"],
            ["2 to 5 points", "214", "76.2%"],
            ["5 to 10 points", "297", "64.0%"],
            ["10 to 20 points", "384", "47.9%"],
            ["20 points and over", "198", "27.8%"],
            ["All", "1,260", "56.6%"],
          ],
        ),
        p("Source: Tiwari (2026), Table 6."),
        p(
          "Taken together, 74.5% of seats won by under 5 points went to a different party at the next election. For seats won by 20 points or more, the figure was 27.8%. Only 107 of the 630 seats elected the same party in 2012, 2017 and 2022.",
        ),
        p(
          "Retention also followed the statewide result. In Uttar Pradesh, 20.3% of seats stayed with the same party from 2012 to 2017, and 69.0% from 2017 to 2022. In Punjab, 26.5% stayed with the same party from 2017 to 2022.",
        ),
      ],
    },
    {
      id: "seats-that-were-close-in-both-2017-and-2022",
      heading: "Seats that were close in both 2017 and 2022",
      blocks: [
        p(
          "50 seats were won by under 5 points in both 2017 and 2022. 35 of them are in Uttar Pradesh, 10 in Punjab, 3 in Uttarakhand and 2 in Goa.",
        ),
        p("The 35 Uttar Pradesh seats, with the 2017 and 2022 margins in points:"),
        table(
          "Uttar Pradesh seats close in both 2017 and 2022",
          ["Constituency", "2017 margin", "2022 margin"],
          ["left", "right", "right"],
          [
            ["Nakur", "1.6", "0.1"],
            ["Saharanpur Nagar", "1.7", "2.5"],
            ["Moradabad", "1.1", "0.2"],
            ["Kithore", "4.5", "0.9"],
            ["Dholana", "1.4", "4.5"],
            ["Mant", "0.2", "4.3"],
            ["Patiali", "1.9", "1.8"],
            ["Mainpuri", "4.5", "3.2"],
            ["Bisauli", "4.7", "0.7"],
            ["Jalalabad", "4.5", "2.1"],
            ["Maholi", "1.5", "4.9"],
            ["Biswan", "4.5", "4.4"],
            ["Mahmudabad", "0.9", "2.4"],
            ["Sidhauli", "1.1", "4.0"],
            ["Shahabad", "1.9", "2.8"],
            ["Unchahar", "0.9", "3.1"],
            ["Isauli", "2.2", "0.1"],
            ["Kannauj", "1.0", "2.2"],
            ["Bharthana", "0.9", "3.1"],
            ["Bidhuna", "1.8", "3.4"],
            ["Pratappur", "1.3", "4.8"],
            ["Handia", "4.2", "1.6"],
            ["Katehari", "2.7", "3.1"],
            ["Matera", "0.8", "4.9"],
            ["Bahraich", "3.1", "1.8"],
            ["Shrawasti", "0.2", "0.6"],
            ["Gainsari", "1.2", "3.1"],
            ["Domariaganj", "0.1", "0.4"],
            ["Pharenda", "1.2", "0.6"],
            ["Badlapur", "1.2", "0.6"],
            ["Shahganj", "4.3", "0.3"],
            ["Mungra Badshahpur", "2.9", "2.4"],
            ["Machhlishahr", "2.0", "3.9"],
            ["Bhadohi", "0.5", "2.0"],
            ["Dudhi", "0.6", "3.1"],
          ],
        ),
        p(
          "Source: seat-level data deposited with Tiwari (2026). The file lists the 50 seats that were under 5 points in both elections.",
        ),
      ],
    },
    {
      id: "statewide-swing-and-close-seats",
      heading: "Statewide swing and close seats",
      blocks: [
        p(
          "A second Barnstorm paper, [Tipping-point swings for the 2027 Indian state assembly elections](https://doi.org/10.5281/zenodo.24338661) (18 November 2026), records the uniform swing at which the incumbent camp would fall below the majority mark, starting from the 2022 result. For Uttar Pradesh, on 2022 seats regrouped on alliance lines as of November 2026, that swing is 4.0 points from the NDA, which starts from 287 of 403 seats. For Uttarakhand it is 4.5 points from the BJP. These are baselines from past results, not forecasts.",
        ),
      ],
    },
    {
      id: "what-this-means-for-a-2027-campaign",
      heading: "What this means for a 2027 campaign",
      blocks: [
        p(
          "A seat won by under 5 points in 2022 is a seat where a small change in votes decided the result. Dhampur was won by 203 votes and Kursi by 217. For a party or a candidate, the first list of seats to review is the 181 seats won by under 5 points, starting with the 50 that were also close in 2017.",
        ),
        p(
          "Barnstorm Co-operations does this seat-level work for campaigns: past margins, booth-level results, and field planning for the seats a campaign chooses to defend or target. Founder Shubh Tiwari has 13+ years of experience in election campaigns.",
        ),
        p(
          "**Planning a 2027 assembly campaign?** Send us the state and the seats you are working on. We will reply with what the past results show for those seats and how we would organise the campaign.",
        ),
        ul(
          [
            "Email: [poll@barncops.in](mailto:poll@barncops.in?subject=2027%20campaign%20enquiry%20-%20marginal%20seats%20page)",
            "WhatsApp: [+91 95222 36699](https://wa.me/919522236699?text=Hello%2C%20I%20am%20contacting%20you%20from%20the%20BarnCops%20page%20%22Marginal%20seats%20in%20the%202027%20assembly%20elections%22.%20I%20would%20like%20to%20discuss%20a%202027%20campaign.)",
            "[Contact Barnstorm](/contact)",
          ],
          true,
        ),
      ],
    },
    {
      id: "sources-and-data",
      heading: "Sources and data",
      blocks: [
        ul([
          "Shubh Tiwari (2026), Marginal Seats in the 2027 Assembly Elections: Seat-by-Seat Winning Margins and Seat Retention in Uttar Pradesh, Punjab, Uttarakhand and Goa, 2012 to 2022. Working paper v1.0, 15 December 2026. DOI [10.5281/zenodo.25235620](https://doi.org/10.5281/zenodo.25235620). CC BY 4.0. Seat-level data and scripts are deposited with the paper.",
          "Shubh Tiwari (2026), Tipping-point swings for the 2027 Indian state assembly elections: a baseline from historical results. 18 November 2026. DOI [10.5281/zenodo.24338661](https://doi.org/10.5281/zenodo.24338661).",
          "Election Commission of India statistical reports, and TCPD Indian Elections Data, as compiled in the Barnstorm Election Atlas.",
        ]),
        p("Limits: the paper counts party labels, not candidates. Bye-elections and defections since 2022 are not reflected."),
      ],
    },
    {
      id: "related-pages",
      heading: "Related pages",
      blocks: [
        ul([
          "[Assembly elections 2027: dates, states and schedule](/2027-assembly-elections)",
          "[यूपी विधानसभा चुनाव 2027 कब होगा](/hi/up-election-2027)",
          "[Election campaign management](/election-campaign-management)",
          "[Booth management](/booth-management)",
          "[Political intelligence](/political-intelligence)",
          "[Political consulting](/political-consulting)",
          "Seat histories on the Election Atlas: [Uttar Pradesh](https://atlas.barncops.in/uttar-pradesh/), [Punjab](https://atlas.barncops.in/punjab/), [Uttarakhand](https://atlas.barncops.in/uttarakhand/), [Goa](https://atlas.barncops.in/goa/)",
        ]),
      ],
    },
    {
      id: "questions",
      heading: "Questions",
      blocks: [],
      faqs: MARGINAL_FAQS,
    },
  ],
  faqs: MARGINAL_FAQS,
};

export const HUB_PAGE: ElectionPageCopy = {
  path: "/2027-assembly-elections",
  title: "Assembly Elections 2027: Dates, States and Schedule | BarnCops",
  description:
    "Assembly elections in UP, Punjab, Uttarakhand, Goa and Manipur are due in early 2027. Dates, states, term-end dates, the 2022 schedule and candidate lists.",
  h1: "Assembly elections 2027: dates, states and schedule",
  kicker: "Assembly elections 2027",
  byline: `Updated ${d.updated_display.en} · By [Shubh Tiwari](/shubh-tiwari), Founder, Barnstorm Co-operations`,
  ogLocale: "en_IN",
  intro: hubIntro(),
  sections: [
    {
      id: "which-states-have-assembly-elections-in-2027",
      heading: "Which states have assembly elections in 2027",
      blocks: [
        p(
          "An assembly's term runs for five years from its first meeting, unless it is dissolved earlier. The election has to be completed before the term ends.",
        ),
        table(
          "Which states have assembly elections in 2027",
          [
            "State",
            "Seats",
            "Majority mark",
            "Assembly term ends",
            "Expected window",
            "Schedule status",
            "Largest party, 2022",
          ],
          ["left", "right", "right", "left", "left", "left", "left"],
          d.states.map((state) => [
            state.state_en,
            String(state.seats),
            String(state.majority),
            state.term_ends_display.en,
            state.expected_window.en,
            stateScheduleStatus(state, "en"),
            state.winner_2022.en,
          ]),
        ),
        p(
          "Sources: term-end dates from the Election Commission of India's table of terms of the houses, as reproduced by [Oquilia](https://www.oquilia.com/elections/lab/assembly-election-calendar) (read 30 November 2026). Seats, majority marks and 2022 results from ECI results, as compiled in Barnstorm's working paper [Tipping-point swings for the 2027 Indian state assembly elections](https://doi.org/10.5281/zenodo.24338661).",
        ),
        p(
          "The five early-2027 assemblies together have 690 seats. Manipur's term ends first, on 13 March 2027. Uttar Pradesh's term ends on 22 May 2027. Gujarat's term ends on 19 December 2027, and Himachal Pradesh's on 3 January 2028.",
        ),
      ],
    },
    {
      id: "the-2022-schedule-for-reference",
      heading: "The 2022 schedule, for reference",
      blocks: [
        p(
          "The Election Commission announced the 2022 schedule for the five states on 8 January 2022. Counting for all five was on 10 March 2022.",
        ),
        table(
          "The 2022 schedule, for reference",
          ["State", "Phases", "Polling dates, 2022"],
          ["left", "right", "left"],
          d.schedule_2022.rows.map((row) => [row.state_en, String(row.phases), row.poll_dates_en]),
        ),
        p(
          "Source: [The Indian Express, 2022 full schedule](https://indianexpress.com/elections/assembly-election-dates-full-schedule-punjab-uttar-pradesh-uttarakhand-goa-manipur-7713017/). The 2027 dates may be different.",
        ),
      ],
    },
    {
      id: "what-the-model-code-of-conduct-means",
      heading: "What the Model Code of Conduct means",
      blocks: [
        p(
          "The Model Code of Conduct is the set of guidelines issued by the Election Commission for political parties and candidates during elections. It covers speeches, polling day, polling booths, the use of government office, election manifestos, processions and general conduct. It comes into force as soon as the Commission announces the election schedule, and stays in force until the election is over. In 2022 it came into force on 8 January, the day the schedule was announced.",
        ),
        p(
          "Source: [The Indian Express on the 2022 announcement](https://indianexpress.com/elections/assembly-election-dates-full-schedule-punjab-uttar-pradesh-uttarakhand-goa-manipur-7713017/).",
        ),
      ],
    },
    {
      id: "voter-roll-dates",
      heading: "Voter-roll dates",
      blocks: [
        p(
          `The final electoral rolls for the special summary revision, with 1 January 2027 as the qualifying date, are due on ${d.voter_rolls.final_roll_display.en} in Uttar Pradesh, Punjab, Uttarakhand, Goa and Manipur. A person must be on the electoral roll to vote.`,
        ),
        p(d.voter_rolls.up_note.en),
        p(
          "Sources: [ECI special summary revision schedule, reported by NewKerala](https://www.newkerala.com/news/a/eci-issues-schedule-ssr-final-list-out-jan-669.htm); [Hindustan Times, quoting the UP Chief Electoral Officer](https://www.hindustantimes.com/cities/lucknow-news/112-crore-names-added-to-up-voter-rolls-during-ssr-so-far-ceo-rinwa-101798569048115.html).",
        ),
      ],
    },
    {
      id: "candidate-lists-announced-so-far",
      heading: "Candidate lists announced so far",
      blocks: [
        p(
          `As of ${d.updated_display.en}, parties have announced these candidate lists for the 2027 assembly elections. Official candidate lists are filed after the election is notified.`,
        ),
        table(
          "Candidate lists announced so far",
          ["State", "Party", "What has been announced"],
          ["left", "left", "left"],
          d.candidate_lists.items.map((item) => [
            item.state,
            item.party_en,
            `${item.summary_en} ([source](${item.source}))`,
          ]),
        ),
        p(d.candidate_lists.not_listed_note.en),
      ],
    },
    {
      id: "close-seats-in-2022",
      heading: "Close seats in 2022",
      blocks: [
        p(
          "In 2022, 181 of the 630 assembly seats in Uttar Pradesh, Punjab, Uttarakhand and Goa were won by less than 5 percentage points, and 131 of them were in Uttar Pradesh. The seat tables are on [Marginal seats in the 2027 assembly elections](/2027-assembly-elections-marginal-seats).",
        ),
        p("Hindi readers can see the UP details on [यूपी विधानसभा चुनाव 2027 कब होगा](/hi/up-election-2027)."),
      ],
    },
    {
      id: "for-campaigns",
      heading: "For campaigns",
      blocks: [
        p(
          "Barnstorm Co-operations plans and runs election campaigns, including booth management, field organisation and seat-level analysis. Founder Shubh Tiwari has 13+ years of experience in election campaigns.",
        ),
        p("**Planning a 2027 assembly campaign?** Tell us the state and the seats you are working on."),
        ul(
          [
            "Email: [poll@barncops.in](mailto:poll@barncops.in?subject=2027%20campaign%20enquiry%20-%20assembly%20elections%202027%20page)",
            "WhatsApp: [+91 95222 36699](https://wa.me/919522236699?text=Hello%2C%20I%20am%20contacting%20you%20from%20the%20BarnCops%20page%20%22Assembly%20elections%202027%3A%20dates%2C%20states%20and%20schedule%22.%20I%20would%20like%20to%20discuss%20a%202027%20campaign.)",
            "[Election campaign management](/election-campaign-management) · [Contact](/contact)",
          ],
          true,
        ),
      ],
    },
    {
      id: "sources",
      heading: "Sources",
      blocks: [
        ul([
          "Election Commission table of terms of the houses, via [Oquilia](https://www.oquilia.com/elections/lab/assembly-election-calendar)",
          "[Vidhan Sabha India, when the 2027 dates will be announced](https://vidhansabhaindia.com/election-2027-schedule-when-will-eci-announce-dates/)",
          "[The Indian Express, 2022 schedule and Model Code of Conduct](https://indianexpress.com/elections/assembly-election-dates-full-schedule-punjab-uttar-pradesh-uttarakhand-goa-manipur-7713017/)",
          "[NewKerala, ECI special summary revision schedule](https://www.newkerala.com/news/a/eci-issues-schedule-ssr-final-list-out-jan-669.htm)",
          "[Hindustan Times, UP Chief Electoral Officer on the final voter list](https://www.hindustantimes.com/cities/lucknow-news/112-crore-names-added-to-up-voter-rolls-during-ssr-so-far-ceo-rinwa-101798569048115.html)",
          "Candidate lists: [CNBC TV18, AAP Punjab](https://www.cnbctv18.com/india/politics/aap-announces-candidates-for-all-117-punjab-assembly-seats-check-full-list-here-20060189.htm), [The Economic Times, SP](https://m.economictimes.com/news/elections/assembly-elections/uttar-pradesh/samajwadi-party-releases-first-list-of-five-candidates-for-2027-up-elections/articleshow/136137433.cms), [Hindustan Times, BSP](https://www.hindustantimes.com/cities/lucknow-news/bsp-releases-fifth-list-of-candidates-for-15-uttar-pradesh-assembly-seats-101798433848114.html), [The Hindu, Goa Congress](https://www.thehindu.com/news/national/goa/congress-announces-first-list-of-11-candidates-for-2027-goa-assembly-polls/article71859903.ece)",
          "Shubh Tiwari (2026), Tipping-point swings for the 2027 Indian state assembly elections, DOI [10.5281/zenodo.24338661](https://doi.org/10.5281/zenodo.24338661)",
          "Shubh Tiwari (2026), Marginal Seats in the 2027 Assembly Elections, DOI [10.5281/zenodo.25235620](https://doi.org/10.5281/zenodo.25235620)",
        ]),
      ],
    },
    {
      id: "related-pages",
      heading: "Related pages",
      blocks: [
        ul([
          "[Marginal seats in the 2027 assembly elections](/2027-assembly-elections-marginal-seats)",
          "[यूपी विधानसभा चुनाव 2027 कब होगा](/hi/up-election-2027)",
          "[Election campaign management](/election-campaign-management)",
          "[Booth management](/booth-management)",
          "[Political consulting](/political-consulting)",
        ]),
      ],
    },
    {
      id: "questions",
      heading: "Questions",
      blocks: [],
      faqs: hubFaqs(),
    },
  ],
  faqs: hubFaqs(),
};

export const HINDI_UP_PAGE: ElectionPageCopy = {
  path: "/hi/up-election-2027",
  title: "यूपी विधानसभा चुनाव 2027 कब होगा: तारीख, सीटें और उम्मीदवार",
  description:
    "यूपी विधानसभा चुनाव 2027 कब होगा? चुनाव आयोग ने अभी तारीखों का ऐलान नहीं किया है। सीटें, 2022 का नतीजा, अंतिम मतदाता सूची और अब तक घोषित उम्मीदवार।",
  h1: "यूपी विधानसभा चुनाव 2027 कब होगा",
  kicker: "यूपी विधानसभा चुनाव 2027",
  byline: `अपडेट: ${d.updated_display.hi} · लेखक: [शुभ तिवारी](/shubh-tiwari), संस्थापक, Barnstorm Co-operations`,
  ogLocale: "hi_IN",
  htmlLang: "hi",
  intro: hindiIntro(),
  sections: [
    {
      id: "seats-and-majority",
      heading: "सीटें और बहुमत",
      blocks: [
        p("उत्तर प्रदेश विधानसभा में 403 सीटें हैं। सरकार बनाने के लिए 202 सीटें चाहिए।"),
        table(
          "सीटें और बहुमत",
          ["बात", "आंकड़ा"],
          ["left", "right"],
          [
            ["कुल सीटें", "403"],
            ["बहुमत के लिए सीटें", "202"],
            ["विधानसभा का कार्यकाल पूरा होने की तारीख", "22 मई 2027"],
            ["2022 में चरण", "7"],
          ],
        ),
        p(
          "स्रोत: कार्यकाल की तारीख चुनाव आयोग की तालिका से, [Oquilia](https://www.oquilia.com/elections/lab/assembly-election-calendar) पर उद्धृत। सीटें और बहुमत, चुनाव आयोग के नतीजे।",
        ),
      ],
    },
    {
      id: "result-2022",
      heading: "2022 का नतीजा और चरण",
      blocks: [
        p(
          "2022 में भारतीय जनता पार्टी ने 403 में से 255 सीटें जीतीं और समाजवादी पार्टी ने 111 सीटें। चुनाव आयोग ने 2022 का कार्यक्रम 8 जनवरी 2022 को घोषित किया था। उत्तर प्रदेश में मतदान सात चरणों में हुआ और मतगणना 10 मार्च 2022 को हुई।",
        ),
        table(
          "2022 का नतीजा और चरण",
          ["चरण", "मतदान की तारीख, 2022"],
          ["left", "left"],
          [
            ["पहला", "10 फरवरी 2022"],
            ["दूसरा", "14 फरवरी 2022"],
            ["तीसरा", "20 फरवरी 2022"],
            ["चौथा", "23 फरवरी 2022"],
            ["पांचवां", "27 फरवरी 2022"],
            ["छठा", "3 मार्च 2022"],
            ["सातवां", "7 मार्च 2022"],
          ],
        ),
        p(
          "स्रोत: [The Indian Express, 2022 का पूरा कार्यक्रम](https://indianexpress.com/elections/assembly-election-dates-full-schedule-punjab-uttar-pradesh-uttarakhand-goa-manipur-7713017/); 2022 के सीट आंकड़े Barnstorm के शोध पत्र [Marginal Seats in the 2027 Assembly Elections](https://doi.org/10.5281/zenodo.25235620) से। 2027 के चरण और तारीखें अलग हो सकती हैं।",
        ),
      ],
    },
    {
      id: "final-voter-list",
      heading: "अंतिम मतदाता सूची",
      blocks: [
        p(d.voter_rolls.up_note.hi),
        p(
          "स्रोत: [Hindustan Times, उत्तर प्रदेश के मुख्य निर्वाचन अधिकारी के हवाले से](https://www.hindustantimes.com/cities/lucknow-news/112-crore-names-added-to-up-voter-rolls-during-ssr-so-far-ceo-rinwa-101798569048115.html)।",
        ),
      ],
    },
    {
      id: "candidates-so-far",
      heading: "अब तक घोषित उम्मीदवार",
      blocks: [
        p(
          `${d.updated_display.hi} तक उत्तर प्रदेश के लिए ये सूचियां सामने आ चुकी हैं। चुनाव की अधिसूचना के बाद ही उम्मीदवारी के आधिकारिक पर्चे भरे जाते हैं।`,
        ),
        table(
          "अब तक घोषित उम्मीदवार",
          ["पार्टी", "अब तक क्या घोषित हुआ"],
          ["left", "left"],
          upCandidateLists().map((item) => [
            item.party_hi,
            `${item.summary_hi} ([स्रोत](${item.source}))`,
          ]),
        ),
        p(d.candidate_lists.not_listed_note.hi),
      ],
    },
    {
      id: "model-code",
      heading: "आदर्श आचार संहिता",
      blocks: [
        p(
          "आदर्श आचार संहिता चुनाव आयोग के वे नियम हैं जो चुनाव के दौरान राजनीतिक दलों और उम्मीदवारों पर लागू होते हैं। इनमें भाषण, मतदान का दिन, मतदान केंद्र, सरकारी पद का इस्तेमाल, घोषणापत्र, जुलूस और सामान्य आचरण शामिल हैं। चुनाव आयोग जैसे ही चुनाव कार्यक्रम की घोषणा करता है, यह संहिता लागू हो जाती है। 2022 में यह 8 जनवरी को लागू हुई थी, जिस दिन कार्यक्रम का ऐलान हुआ था।",
        ),
        p(
          "स्रोत: [The Indian Express, 2022 के कार्यक्रम की घोषणा](https://indianexpress.com/elections/assembly-election-dates-full-schedule-punjab-uttar-pradesh-uttarakhand-goa-manipur-7713017/)।",
        ),
      ],
    },
    {
      id: "close-seats-2022",
      heading: "2022 में कम अंतर वाली सीटें",
      blocks: [
        p(
          "2022 में उत्तर प्रदेश की 403 सीटों में से 131 पर जीत का अंतर 5 प्रतिशत अंक से कम रहा। इनमें 46 सीटों पर अंतर 2 प्रतिशत अंक से भी कम था। इन 131 सीटों में से 100 पर मुकाबला भाजपा और समाजवादी पार्टी के बीच था। धामपुर में भाजपा ने समाजवादी पार्टी को 203 वोटों से हराया और कुर्सी में 217 वोटों से।",
        ),
        p(
          "2012 से 2022 के बीच उत्तर प्रदेश, पंजाब, उत्तराखंड और गोवा में 5 प्रतिशत अंक से कम अंतर से जीती गई सीटों में से 74.5% अगले चुनाव में किसी दूसरे दल के पास चली गईं।",
        ),
        p(
          "पूरी सूची और तालिकाएं: [Marginal seats in the 2027 assembly elections](/2027-assembly-elections-marginal-seats)। सातों राज्यों की तारीखें: [Assembly elections 2027: dates, states and schedule](/2027-assembly-elections)।",
        ),
      ],
    },
    {
      id: "for-campaigns",
      heading: "चुनाव अभियान के लिए",
      blocks: [
        p(
          "Barnstorm Co-operations चुनाव अभियान की योजना बनाता है और उसे चलाता है। इसमें बूथ प्रबंधन, जमीनी संगठन और सीट स्तर का विश्लेषण शामिल है। संस्थापक शुभ तिवारी को चुनाव अभियानों का 13+ वर्षों का अनुभव है।",
        ),
        p("**2027 के विधानसभा चुनाव की तैयारी कर रहे हैं?** हमें राज्य और वे सीटें बताएं जिन पर आप काम कर रहे हैं।"),
        ul(
          [
            "ईमेल: [poll@barncops.in](mailto:poll@barncops.in?subject=2027%20campaign%20enquiry%20-%20Hindi%20UP%20election%202027%20page)",
            "WhatsApp: [+91 95222 36699](https://wa.me/919522236699?text=%E0%A4%A8%E0%A4%AE%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A5%87%2C%20%E0%A4%AE%E0%A5%88%E0%A4%82%20BarnCops%20%E0%A4%95%E0%A5%87%20%E0%A4%AA%E0%A5%87%E0%A4%9C%20%22%E0%A4%AF%E0%A5%82%E0%A4%AA%E0%A5%80%20%E0%A4%B5%E0%A4%BF%E0%A4%A7%E0%A4%BE%E0%A4%A8%E0%A4%B8%E0%A4%AD%E0%A4%BE%20%E0%A4%9A%E0%A5%81%E0%A4%A8%E0%A4%BE%E0%A4%B5%202027%20%E0%A4%95%E0%A4%AC%20%E0%A4%B9%E0%A5%8B%E0%A4%97%E0%A4%BE%22%20%E0%A4%B8%E0%A5%87%20%E0%A4%B8%E0%A4%82%E0%A4%AA%E0%A4%B0%E0%A5%8D%E0%A4%95%20%E0%A4%95%E0%A4%B0%20%E0%A4%B0%E0%A4%B9%E0%A4%BE%20%E0%A4%B9%E0%A5%82%E0%A4%82%E0%A5%A4%20%E0%A4%AE%E0%A5%88%E0%A4%82%202027%20%E0%A4%95%E0%A5%87%20%E0%A4%9A%E0%A5%81%E0%A4%A8%E0%A4%BE%E0%A4%B5%20%E0%A4%85%E0%A4%AD%E0%A4%BF%E0%A4%AF%E0%A4%BE%E0%A4%A8%20%E0%A4%AA%E0%A4%B0%20%E0%A4%AC%E0%A4%BE%E0%A4%A4%20%E0%A4%95%E0%A4%B0%E0%A4%A8%E0%A4%BE%20%E0%A4%9A%E0%A4%BE%E0%A4%B9%E0%A4%A4%E0%A4%BE%20%E0%A4%B9%E0%A5%82%E0%A4%82%E0%A5%A4)",
            "[संपर्क](/contact)",
          ],
          true,
        ),
      ],
    },
    {
      id: "sources",
      heading: "स्रोत",
      blocks: [
        ul([
          "[Oquilia, विधानसभा कार्यकाल की तालिका](https://www.oquilia.com/elections/lab/assembly-election-calendar)",
          "[The Indian Express, 2022 का कार्यक्रम](https://indianexpress.com/elections/assembly-election-dates-full-schedule-punjab-uttar-pradesh-uttarakhand-goa-manipur-7713017/)",
          "[Hindustan Times, अंतिम मतदाता सूची](https://www.hindustantimes.com/cities/lucknow-news/112-crore-names-added-to-up-voter-rolls-during-ssr-so-far-ceo-rinwa-101798569048115.html)",
          "[The Economic Times, समाजवादी पार्टी की पहली सूची](https://m.economictimes.com/news/elections/assembly-elections/uttar-pradesh/samajwadi-party-releases-first-list-of-five-candidates-for-2027-up-elections/articleshow/136137433.cms)",
          "[Hindustan Times, बसपा की पांचवीं सूची](https://www.hindustantimes.com/cities/lucknow-news/bsp-releases-fifth-list-of-candidates-for-15-uttar-pradesh-assembly-seats-101798433848114.html)",
          "शुभ तिवारी (2026), Marginal Seats in the 2027 Assembly Elections, DOI [10.5281/zenodo.25235620](https://doi.org/10.5281/zenodo.25235620)",
        ]),
      ],
    },
    {
      id: "related-pages",
      heading: "संबंधित पेज",
      blocks: [
        ul([
          "[Assembly elections 2027: dates, states and schedule](/2027-assembly-elections)",
          "[Marginal seats in the 2027 assembly elections](/2027-assembly-elections-marginal-seats)",
          "[परिसीमन 2026 (हिंदी)](/hi/delimitation)",
          "[चुनाव अभियान प्रबंधन](/election-campaign-management)",
        ]),
      ],
    },
    {
      id: "questions",
      heading: "सवाल",
      blocks: [],
      faqs: hindiFaqs(),
    },
  ],
  faqs: hindiFaqs(),
};

export function marginalSeatsJsonLd() {
  const path = MARGINAL_SEATS_PAGE.path;
  return {
    "@context": "https://schema.org",
    "@graph": [
      articleJsonLd({
        path,
        headline: "Marginal seats in the 2027 assembly elections",
        description:
          "181 of 630 assembly seats in UP, Punjab, Uttarakhand and Goa were won by under 5 points in 2022. 131 are in UP.",
        inLanguage: "en-IN",
        citation: ["https://doi.org/10.5281/zenodo.25235620", "https://doi.org/10.5281/zenodo.24338661"],
        about: ["2027 assembly elections", "Uttar Pradesh election 2027", "marginal seats", "winning margin"],
      }),
      {
        "@type": "Dataset",
        "@id": `${absoluteUrl(path)}#dataset`,
        name: "Marginal seats in the 2022 assembly elections: Uttar Pradesh, Punjab, Uttarakhand and Goa",
        description:
          "Winning-margin bands and seats won by under 5 points in 2012, 2017 and 2022, from Election Commission of India results.",
        creator: { "@type": "Person", name: "Shubh Tiwari" },
        license: "https://creativecommons.org/licenses/by/4.0/",
        isBasedOn: "https://doi.org/10.5281/zenodo.25235620",
        spatialCoverage: ["Uttar Pradesh", "Punjab", "Uttarakhand", "Goa"],
        temporalCoverage: "2012/2022",
      },
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Assembly elections 2027", path: "/2027-assembly-elections" },
        { name: "Marginal seats in the 2027 assembly elections", path },
      ]),
      faqJsonLd(MARGINAL_SEATS_PAGE.faqs),
    ],
  };
}

export function hubJsonLd() {
  const path = HUB_PAGE.path;
  return {
    "@context": "https://schema.org",
    "@graph": [
      articleJsonLd({
        path,
        headline: "Assembly elections 2027: dates, states and schedule",
        description:
          "Assembly elections in UP, Punjab, Uttarakhand, Goa and Manipur are due in early 2027. Dates, states, term-end dates, the 2022 schedule and candidate lists.",
        inLanguage: "en-IN",
        about: [
          "assembly election 2027",
          "assembly election 2027 date",
          "assembly election 2027 schedule",
          "2027 elections in India",
        ],
      }),
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Assembly elections 2027", path },
      ]),
      faqJsonLd(HUB_PAGE.faqs),
    ],
  };
}

export function hindiUpJsonLd() {
  const path = HINDI_UP_PAGE.path;
  return {
    "@context": "https://schema.org",
    "@graph": [
      articleJsonLd({
        path,
        headline: "यूपी विधानसभा चुनाव 2027 कब होगा",
        description:
          "यूपी विधानसभा चुनाव 2027 की तारीख की स्थिति, सीटें, 2022 का नतीजा, अंतिम मतदाता सूची और अब तक घोषित उम्मीदवार।",
        inLanguage: "hi-IN",
        about: ["यूपी विधानसभा चुनाव 2027", "उत्तर प्रदेश चुनाव 2027", "UP election 2027"],
      }),
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Assembly elections 2027", path: "/2027-assembly-elections" },
        { name: "यूपी विधानसभा चुनाव 2027 कब होगा", path },
      ]),
      faqJsonLd(HINDI_UP_PAGE.faqs),
    ],
  };
}

export function electionPageHead(
  copy: ElectionPageCopy,
  jsonLd: unknown,
  alternates: { rel: string; hreflang: string; href: string }[],
) {
  const url = absoluteUrl(copy.path);
  return {
    meta: [
      { title: copy.title },
      { name: "description", content: copy.description },
      { name: "robots", content: ELECTION_2027_ROBOTS },
      { property: "og:title", content: copy.title },
      { property: "og:description", content: copy.description },
      { property: "og:url", content: url },
      { property: "og:locale", content: copy.ogLocale },
      { property: "og:image", content: ELECTION_2027_OG_IMAGE },
      ...(copy.htmlLang ? [{ name: "language", content: copy.htmlLang }] : []),
    ],
    links: [{ rel: "canonical", href: url }, ...alternates],
    scripts: [jsonLdScript(jsonLd)],
  };
}
