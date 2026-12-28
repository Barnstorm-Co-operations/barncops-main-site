// Generated verbatim from the SEO reset dev pack (final copy, 18 Dec 2026). Edit the copy, not the markup.

import type { ServicePageCopy } from "@/lib/content/service-pages";

const STATS_4 = "Since 2019 · 10+ states · 200+ assembly segments · 35+ parliamentary constituencies";

const HERO_CTAS = [
  { label: "Send a confidential brief", href: "/contact" },
  { label: "WhatsApp a director", href: "https://wa.me/919522236699" },
] as const;

const CONTACT_LINES = [
  { kind: "p", text: "**Email:** [poll@barncops.in](mailto:poll@barncops.in)" },
  { kind: "p", text: "**WhatsApp:** [+91 95222 36699](https://wa.me/919522236699)" },
  {
    kind: "p",
    text: "**Office:** Unit 5, 6, 7 & 8, 5th Floor, Bansal One, CW-2, Habibganj Railway Station, Zone-II, Bhopal 462016, Madhya Pradesh, India",
  },
] as const;

const AUDIENCE = "Election candidates, sitting MPs and MLAs, political party units";

export const boothManagement: ServicePageCopy = {
  path: "/booth-management",
  title: "Booth Management Services for Elections in India | BarnCops",
  description:
    "Election booth management company in India: booth files from the roll, booth committees, panna pramukhs, voter outreach, turnout and polling-day agents.",
  h1: "Booth management services for Indian elections, booth by booth",
  hero: {
    paragraphs: [
      "BarnCops (Barnstorm Co-operations) is an election booth management company in India, based in Bhopal. We build the booth file from the electoral roll, set up booth committees and panna pramukhs, track voter outreach and turnout booth by booth, and run booth agents on polling day. The work is led by [Shubh Tiwari](/shubh-tiwari), who has 13+ years in elections and political communication.",
    ],
    stats: STATS_4,
    ctas: HERO_CTAS,
  },
  sections: [
    {
      title: "What booth management means in an election",
      blocks: [
        {
          kind: "p",
          text: "A Vidhan Sabha seat usually has a few hundred polling booths, and each booth covers a fixed set of voters on the electoral roll. Booth management is the work of knowing every one of those booths: who the voters are, how the booth voted last time, who from the party is responsible for it, and how many of its voters actually turn out on polling day.",
        },
        {
          kind: "p",
          text: "Most seats are decided in a set of booths where turnout, a small swing or one community moves the margin. That is why we start booth management from the roll and from past results, and keep the file updated every night during the campaign.",
        },
      ],
    },
    {
      title: "Our booth management services",
      blocks: [
        {
          kind: "table",
          head: ["Service", "What we do"],
          rows: [
            [
              "Booth file from the roll",
              "Every booth listed with its voters, past results, turnout and party strength, checked against the current electoral roll",
            ],
            [
              "Booth classification",
              "Booths grouped by past vote share and margin: strong, swing and weak booths, so effort goes where it changes the result",
            ],
            [
              "Booth committee and panna pramukh set-up",
              "A named in-charge for every booth and a panna pramukh for each page or small group of voters on the roll",
            ],
            [
              "Booth-level voter outreach",
              "Door-to-door contact lists, household visits and follow-up, recorded against the booth",
            ],
            [
              "Turnout operations",
              "Tracking which voters have been contacted, which have confirmed support, and which need a visit before polling day",
            ],
            [
              "Nightly reconciliation",
              "Contacts, volunteer movement and booth status written back the same night",
            ],
            [
              "Polling day",
              "Booth agents, our polling-day app for voter slips, and turnout tracked through the day",
            ],
            [
              "After the result",
              "The booth file carried into constituency work with [Mandata.ai](/mandata)",
            ],
          ],
        },
      ],
    },
    {
      title: "Building the booth file",
      blocks: [
        {
          kind: "p",
          text: "The booth file is the base of everything else. For each booth we put together:",
        },
        {
          kind: "ul",
          items: [
            "the current electoral roll for that booth, with additions and deletions",
            "past results for the seat and, where available, booth-wise voting patterns",
            "turnout in the last elections",
            "local issues raised by residents",
            "the party's existing workers, committee members and volunteers in that booth",
          ],
        },
        {
          kind: "p",
          text: "Our [Barnstorm Election Atlas](https://atlas.barncops.in/) holds every Lok Sabha and Vidhan Sabha result since 1952, so the history of a seat is easy to check, as on the [Hardoi Vidhan Sabha election results](https://atlas.barncops.in/uttar-pradesh/vidhan-sabha/hardoi/) and [Iglas Vidhan Sabha election results](https://atlas.barncops.in/uttar-pradesh/vidhan-sabha/iglas/) pages. For a quick question about a seat's past results, you can also ask [Ask Sarathi](https://atlas.barncops.in/ask-sarathi/) on WhatsApp.",
        },
        {
          kind: "p",
          text: "Rolls change between elections. Voters move, new voters are added and names are deleted. We check the booth file against the latest roll before the ground team starts work. Our note [The booth is not the territory](/insights/booth-is-the-file) explains why a booth file has to be updated every night.",
        },
      ],
    },
    {
      title: "Booth committees and panna pramukh management",
      blocks: [
        {
          kind: "p",
          text: "A booth committee works only when every person knows their voters and reports back. We help set up:",
        },
        {
          kind: "ul",
          items: [
            "**Booth in-charge:** one named person responsible for the booth, its committee and its reports.",
            "**Booth committee members:** workers for outreach, youth, women and local groups, as the seat needs.",
            "**Panna pramukhs:** each panna pramukh looks after a page of the electoral roll, or a small group of households, and knows those voters personally.",
            "**Polling agents:** trained for polling day duties inside the booth.",
          ],
        },
        {
          kind: "p",
          text: "For each booth we give the team a simple task list: which households to visit, which voters to contact again, and what to report at the end of the day. Reports come back to the war room every night, so gaps in coverage show up early.",
        },
      ],
    },
    {
      title: "Booth-level voter outreach and turnout operations",
      blocks: [
        {
          kind: "p",
          text: "Outreach is planned booth by booth. The field team gets walk lists by booth and by panna, and records each contact. Persuasion visits come first, and turnout work follows closer to polling day.",
        },
        {
          kind: "p",
          text: "Every night we reconcile what the field reported with the booth file. By morning the campaign can see which booths are behind on contacts, which booths need more visits and which volunteers did not report. This is the same nightly write-back we describe on our [election campaign management](/election-campaign-management) page.",
        },
      ],
    },
    {
      title: "Polling day at the booth",
      blocks: [
        {
          kind: "p",
          text: "On polling day the booth team needs three things: agents in place, a way to find each voter's details quickly, and a live view of turnout.",
        },
        {
          kind: "ul",
          items: [
            "**Booth agents** are placed and briefed before polling starts.",
            "**Our own app** monitors voting at the booth and generates voter slips for the booth team. It is a voter ID lookup for the booth team, and it is not an official voter ID.",
            "**Turnout tracking** through the day shows which booths have low voting, so the team can follow up with supporters in time.",
            "**The polling-day war room** collects reports from booths and sends decisions back. See [election war room](/election-war-room).",
          ],
        },
      ],
    },
    {
      title: "Booth management in our past work",
      blocks: [
        {
          kind: "ul",
          items: [
            "**Panipat City, Haryana.** We ran two consecutive urban assembly cycles as one room: integrated media and social command, booth management against the actual roll, and our own application for real-time voter and volunteer tracking. That tracking layer was later productised as [Mandata.ai](/mandata).",
            "**Adarsh Nagar, Delhi.** Social media output was written onto booth maps, so the ground team could walk the same turf the digital desk was producing.",
            "**Jammu & Kashmir.** An opposition war room across 25 target assembly seats ran counter-narrative, media work and booth mobilisation as one file.",
            "**BJP Madhya Pradesh.** Ground war room and booth file.",
          ],
        },
        {
          kind: "p",
          text: "Read the full [mandates](/work) and the [track record](/track-record). Seat-level results are on the public record. Methods stay confidential.",
        },
      ],
    },
    {
      title: "Booth management app: Mandata.ai",
      blocks: [
        {
          kind: "p",
          text: "Many campaigns track booths on paper sheets and WhatsApp groups. [Mandata.ai](https://www.barncops.in/mandata) keeps booths, households, contacts and field notes in one system with named user logins. Its booth intelligence module records contacts and turnout at booth level, and field teams write back the same night. After the election the same booth file is used for Jan-Sunwai grievances, citizen outreach and MPLADS / MLACDS tracking.",
        },
      ],
    },
    {
      title: "Who this service is for",
      blocks: [
        {
          kind: "ul",
          items: [
            "Candidates contesting an assembly or Lok Sabha seat",
            "Sitting MLAs and MPs preparing for re-election",
            "Party units that want booth committees set up and tracked across many seats",
          ],
        },
        {
          kind: "p",
          text: "You can hire us for booth management alone, or as part of full [election campaign management](/election-campaign-management).",
        },
      ],
    },
    {
      title: "How to start",
      blocks: [
        {
          kind: "p",
          text: "Send a confidential brief with the seat, the election date and what your booth structure looks like today. A director reviews it, and we set up a short call with the principals before sending a one-page proposal.",
        },
        ...CONTACT_LINES,
      ],
    },
  ],
  faqTitle: "Frequently asked questions",
  faqs: [
    {
      q: "What is booth management in an election?",
      a: "Booth management is the planning and day-to-day running of campaign work at each polling booth. It covers building the booth file from the electoral roll, setting up the booth committee and panna pramukhs, tracking voter outreach and turnout, and running booth agents on polling day.",
    },
    {
      q: "What does a booth management company do?",
      a: "It builds the booth file for a seat, classifies booths by past results, helps set up and train booth committees, plans voter outreach, reconciles field reports every night and runs polling-day operations at the booth.",
    },
    {
      q: "What is a panna pramukh?",
      a: "A panna pramukh is a party worker responsible for one page (panna) of the electoral roll, or a small group of households in a booth. The panna pramukh knows those voters personally, contacts them during the campaign and helps bring them to vote on polling day.",
    },
    {
      q: "How are booths classified?",
      a: "We group booths by past vote share, margin and turnout into strong, swing and weak booths. This shows where the party needs to protect its vote, where it can gain and where turnout work matters most.",
    },
    {
      q: "Is there an app for booth management?",
      a: "Yes. Mandata.ai, our constituency management platform, keeps booths, households, contacts and field notes in one system with named logins and same-night write-back. On polling day we also use our own app to monitor voting at the booth and generate voter slips for the booth team.",
    },
    {
      q: "Do you provide booth agents on polling day?",
      a: "Yes. We place and brief booth agents, track turnout through the day and run a polling-day war room that collects booth reports and sends decisions back to the field.",
    },
    {
      q: "Can you handle booth management for one seat only?",
      a: "Yes. We work on single assembly or Lok Sabha seats, and also with party units that need booth committees across several seats.",
    },
    {
      q: "What happens to the booth file after the election?",
      a: "The booth file moves into Mandata.ai, where the same booths and households are used for Jan-Sunwai grievances, citizen outreach and constituency work until the next election.",
    },
  ],
  closing: [
    { label: "Send a confidential brief →", href: "/contact" },
    { label: "Explore Mandata.ai", href: "/mandata" },
    { label: "Election Atlas", href: "https://atlas.barncops.in/" },
  ],
  related: [
    { label: "Election campaign management", href: "/election-campaign-management" },
    { label: "Election war room", href: "/election-war-room" },
    { label: "Political intelligence", href: "/political-intelligence" },
    { label: "Political consulting", href: "/political-consulting" },
    { label: "Political social media management", href: "/political-social-media-management" },
  ],
  breadcrumbs: [
    ["Services", "/advisory"],
    ["Booth management", "/booth-management"],
  ],
  service: {
    name: "Election booth management services",
    serviceType: "Booth management",
    description:
      "Booth management for assembly and Lok Sabha elections in India: booth files built from the electoral roll, booth classification, booth committee and panna pramukh set-up, booth-level voter outreach, turnout operations, nightly reconciliation and polling-day booth agents.",
    audienceType: AUDIENCE,
    relatedSoftware: "Mandata.ai",
  },
};

export const politicalIntelligence: ServicePageCopy = {
  path: "/political-intelligence",
  title: "Political Intelligence & Election Data Analytics India | BarnCops",
  description:
    "Political intelligence in India: constituency intelligence from results since 1952, booth-level data, CATI phone surveys and field research with Mandata.ai.",
  h1: "Political intelligence and election data analytics for Indian constituencies",
  hero: {
    paragraphs: [
      "BarnCops (Barnstorm Co-operations) provides political intelligence in India for candidates, sitting MLAs and MPs, and party units. We combine past election results, booth-level data, CATI phone surveys and field research to show where a seat stands, which issues matter to voters and which booths decide the margin. The work is led by [Shubh Tiwari](/shubh-tiwari), who has 13+ years in elections and political communication.",
    ],
    stats:
      "Since 2019 · 10+ states · 35+ parliamentary constituencies · 200+ assembly segments · 90 million+ elector records processed",
    ctas: HERO_CTAS,
  },
  sections: [
    {
      title: "What political intelligence means",
      blocks: [
        {
          kind: "p",
          text: "Political intelligence is the research a campaign or a representative uses to make decisions. It answers practical questions:",
        },
        {
          kind: "ul",
          items: [
            "How has this seat voted over the last few elections, and by what margins?",
            "Which booths have moved, and in which direction?",
            "What are voters unhappy about, and what do they credit the sitting representative for?",
            "How do different groups of voters see the candidates and parties?",
            "What changed this week, and what should the campaign do about it?",
          ],
        },
        {
          kind: "p",
          text: "We put these answers in short reports that a principal can read quickly and a field team can act on.",
        },
      ],
    },
    {
      title: "Our election data analytics services",
      blocks: [
        {
          kind: "table",
          head: ["Service", "What it covers"],
          rows: [
            [
              "Constituency intelligence",
              "Seat history, margins, turnout, vote share by party and swing across elections",
            ],
            [
              "Booth-level analysis",
              "Booths grouped by past results and turnout, to find where the margin is decided",
            ],
            [
              "Voter sentiment research",
              "CATI phone surveys, field surveys and focus groups on issues, satisfaction and candidate preference",
            ],
            [
              "Issue mapping",
              "Local problems by area and booth, taken from surveys and field feedback",
            ],
            [
              "Media and social sentiment",
              "Daily coverage and social media sentiment used to set the campaign line (see [political social media management](/political-social-media-management))",
            ],
            [
              "Tracking during the campaign",
              "Repeat checks through the campaign to see whether the message and the ground work are landing",
            ],
            [
              "Constituency feedback after the election",
              "Jan-Sunwai grievances and citizen feedback tracked in [Mandata.ai](https://www.barncops.in/mandata)",
            ],
          ],
        },
      ],
    },
    {
      title: "Constituency intelligence from the Election Atlas",
      blocks: [
        {
          kind: "p",
          text: "Our [Barnstorm Election Atlas](https://atlas.barncops.in/) holds every Lok Sabha and Vidhan Sabha result since 1952. For any seat we can trace winners, runners-up, margins, vote shares and turnout across elections, and compare assembly results with Lok Sabha results in the same area.",
        },
        {
          kind: "p",
          text: "Seat results on the Atlas: [Tirwa Vidhan Sabha election results](https://atlas.barncops.in/uttar-pradesh/vidhan-sabha/tirwa/), [Hardoi Vidhan Sabha election results](https://atlas.barncops.in/uttar-pradesh/vidhan-sabha/hardoi/) and [Faridabad Lok Sabha election results 2024](https://atlas.barncops.in/lok-sabha/haryana/faridabad/).",
        },
        {
          kind: "p",
          text: "[Ask Sarathi](https://atlas.barncops.in/ask-sarathi/), our election analyst on WhatsApp, answers questions about any seat, party, leader or result in English or Hindi. Every answer comes from the Atlas results database. Ask Sarathi is built by Shubh Tiwari, Founder and Director of Barnstorm Co-operations.",
        },
        {
          kind: "p",
          text: "For client work, our analysts go deeper than a public result page. We connect the seat history with the booth file, the roll and the survey findings, and write the findings as a seat diagnosis.",
        },
      ],
    },
    {
      title: "Voter sentiment: CATI phone surveys and field research",
      blocks: [
        {
          kind: "p",
          text: "Surveys and focus groups are a named service at BarnCops. We run them from booth-level surveys down to household and cluster level.",
        },
        {
          kind: "p",
          text: "**CATI (Computer-Assisted Telephone Interviewing)** surveys call voters by phone and record answers directly into a survey system. They are useful when a campaign needs to cover a whole assembly seat or several seats in a short time, and to repeat the same questions later in the campaign.",
        },
        {
          kind: "p",
          text: "**Field research** means surveys done face to face at households, booth-level surveys, and focus groups with local groups of voters. Field work helps where phone coverage is weak, and it captures local issues in the voters' own words.",
        },
        {
          kind: "p",
          text: "For every survey we agree with the client:",
        },
        {
          kind: "ul",
          items: [
            "the questions, in the local language",
            "the sample size and how respondents are spread across the seat",
            "quotas for groups such as gender and age, where the study needs them",
            "the dates of fieldwork",
            "how the results will be reported, including the margin of error",
          ],
        },
        {
          kind: "p",
          text: "Results are reported with the sample size and margin of error, so the principal can see how firm each finding is.",
        },
      ],
    },
    {
      title: "From findings to decisions",
      blocks: [
        {
          kind: "p",
          text: "Research is useful when it changes what the campaign does next. Each study ends with a short note that covers:",
        },
        {
          kind: "ul",
          items: [
            "where the seat stands and which booths matter most",
            "the issues voters raise most often, by area",
            "which groups of voters are moving and which are steady",
            "what the campaign should do in the next few weeks",
          ],
        },
        {
          kind: "p",
          text: "In our work for Shri Shivraj Singh Chouhan during critical electoral phases, daily media sentiment was used to set the campaign line for the next 72 hours. See the [mandates](/work).",
        },
        {
          kind: "p",
          text: "The findings feed straight into [booth management](/booth-management) and the [election war room](/election-war-room), so the field team works on the booths and issues the research points to.",
        },
      ],
    },
    {
      title: "Political intelligence with Mandata.ai",
      blocks: [
        {
          kind: "p",
          text: "[Mandata.ai](https://www.barncops.in/mandata) is our constituency management platform. It keeps booths, households, contacts, Jan-Sunwai grievances, citizen outreach and MPLADS / MLACDS tracking in one system, with role-based access, activity history and human oversight.",
        },
        {
          kind: "p",
          text: "For political intelligence, Mandata.ai adds what happens between surveys:",
        },
        {
          kind: "ul",
          items: [
            "**Booth intelligence:** contacts, turnout and field notes recorded at booth level, written back the same night.",
            "**Citizen feedback:** grievances and requests from residents, linked to the household and booth they came from.",
            "**Nightly briefing:** a one-page note for the principal on booths that moved, grievances past their deadline and works that stalled.",
          ],
        },
        {
          kind: "p",
          text: "Survey findings, the booth file and citizen feedback then sit on the same constituency record.",
        },
      ],
    },
    {
      title: "Where we have worked",
      blocks: [
        {
          kind: "p",
          text: "Our campaign, field and constituency work covers 10+ states, including Madhya Pradesh, Delhi, Maharashtra, Rajasthan, Haryana, Assam, Odisha, Telangana, Goa, Puducherry and Jammu & Kashmir. In Madhya Pradesh alone it covers 6 Lok Sabha seats and 30 assembly segments across the 2018 and 2023 assembly elections and the 2019 and 2024 Lok Sabha elections. Panipat City, Haryana was run over two consecutive urban assembly cycles, with a tracking layer later productised as Mandata.ai. In Odisha, our field work includes a constituency listening session in Kalahandi in 2019.",
        },
        {
          kind: "p",
          text: "See the [track record](/track-record).",
        },
      ],
    },
    {
      title: "Who this service is for",
      blocks: [
        {
          kind: "ul",
          items: [
            "Candidates who need a clear picture of their seat before planning the campaign",
            "Sitting MLAs and MPs who want to track voter sentiment and local issues between elections",
            "Party units that need seat-level and booth-level research across a state",
          ],
        },
      ],
    },
    {
      title: "How to start",
      blocks: [
        {
          kind: "p",
          text: "Send a confidential brief with the seat or seats, the questions you need answered and your timeline. A director reviews it and sends a one-page proposal with the research method, sample and schedule.",
        },
        ...CONTACT_LINES,
      ],
    },
  ],
  faqTitle: "Frequently asked questions",
  faqs: [
    {
      q: "What is political intelligence?",
      a: "Political intelligence is research that helps a candidate, representative or party make decisions. It combines past election results, booth-level data, voter surveys and field feedback to show where a seat stands, which issues matter and which booths decide the margin.",
    },
    {
      q: "What does an election data analytics company do?",
      a: "It collects and analyses election results, booth data and survey findings, and turns them into reports a campaign can act on, such as seat diagnoses, booth classifications, issue maps and tracking reports.",
    },
    {
      q: "What is a CATI survey?",
      a: "CATI stands for Computer-Assisted Telephone Interviewing. Interviewers call voters by phone and enter answers directly into a survey system. It is useful for covering a whole seat or several seats quickly, and for repeating the same questions later in the campaign.",
    },
    {
      q: "Do you do field surveys and focus groups as well?",
      a: "Yes. Surveys and focus groups are a named service. We run them from booth-level surveys down to household and cluster level, along with issue mapping and voter feedback from the ground.",
    },
    {
      q: "What is constituency intelligence?",
      a: "Constituency intelligence is a detailed picture of one seat: its election history, margins, turnout, booth-level patterns, local issues and voter sentiment, brought together so the campaign or representative can plan.",
    },
    {
      q: "What is Ask Sarathi?",
      a: "Ask Sarathi is our election analyst on WhatsApp. You can ask about any seat, party, leader or result and get an answer in English or Hindi, taken from the Election Atlas database of Lok Sabha and Vidhan Sabha results since 1952.",
    },
    {
      q: "How does Mandata.ai help with political intelligence?",
      a: "Mandata.ai keeps booth contacts, field notes, Jan-Sunwai grievances and citizen feedback on one constituency record, with role-based access. This lets a campaign or office track what voters are saying between surveys.",
    },
    {
      q: "Is client research kept confidential?",
      a: "Yes. Survey findings, methods and client details stay confidential, and every engagement starts with a confidential conversation.",
    },
  ],
  closing: [
    { label: "Send a confidential brief →", href: "/contact" },
    { label: "Explore Mandata.ai", href: "/mandata" },
    { label: "Ask Sarathi", href: "https://atlas.barncops.in/ask-sarathi/" },
  ],
  related: [
    { label: "Political consulting", href: "/political-consulting" },
    { label: "Election campaign management", href: "/election-campaign-management" },
    { label: "Booth management", href: "/booth-management" },
    { label: "Election war room", href: "/election-war-room" },
    { label: "Political social media management", href: "/political-social-media-management" },
    { label: "Mandata.ai", href: "/mandata" },
  ],
  breadcrumbs: [
    ["Services", "/advisory"],
    ["Political intelligence", "/political-intelligence"],
  ],
  service: {
    name: "Political intelligence and election data analytics",
    serviceType: "Political intelligence",
    description:
      "Political intelligence and election data analytics for Indian constituencies: seat history and booth-level analysis from election results since 1952, voter sentiment research through CATI phone surveys, field surveys and focus groups, issue mapping and campaign tracking, linked with Mandata.ai and Ask Sarathi.",
    audienceType: AUDIENCE,
    relatedSoftware: "Mandata.ai",
  },
};

export const electionWarRoom: ServicePageCopy = {
  path: "/election-war-room",
  title: "Election War Room Services in India: Setup & Management | BarnCops",
  description:
    "Election war room services in India: political war room setup, campaign war room management, real-time constituency monitoring, rapid response and polling day.",
  h1: "Election war room setup and management for campaigns in India",
  hero: {
    paragraphs: [
      "BarnCops (Barnstorm Co-operations) sets up and runs election war rooms in India for candidates, sitting MLAs and MPs, and party units. We put one team in charge of daily decisions, track the constituency booth by booth, handle rapid response and brief the principal every day. The work is led by [Shubh Tiwari](/shubh-tiwari), who has 13+ years in elections and political communication.",
    ],
    stats: STATS_4,
    ctas: HERO_CTAS,
  },
  sections: [
    {
      title: "What is an election war room?",
      blocks: [
        {
          kind: "p",
          text: "An election war room is the central team that runs a campaign day to day. It collects reports from the field, research and media teams, decides what to do, and passes instructions back to the ground. It also watches the news and social media, answers attacks quickly and keeps the candidate's schedule and message in line with the campaign plan.",
        },
        {
          kind: "p",
          text: "A war room with clear responsibilities can answer three questions every morning: what changed yesterday, which booths are behind plan, and what each team does today.",
        },
      ],
    },
    {
      title: "Political war room setup",
      blocks: [
        {
          kind: "p",
          text: "We set up the war room around the seat and the size of the campaign. A typical set-up includes:",
        },
        {
          kind: "table",
          head: ["Part", "What it covers"],
          rows: [
            ["War room lead", "One person accountable for daily decisions, reporting to the principal"],
            [
              "Field and booth desk",
              "Booth reports, volunteer movement and coverage gaps from [booth management](/booth-management)",
            ],
            [
              "Research and intelligence desk",
              "Seat history, surveys and voter feedback from [political intelligence](/political-intelligence)",
            ],
            [
              "Media and social desk",
              "News monitoring, social media content and rapid response, run with [political social media management](/political-social-media-management)",
            ],
            [
              "Scheduling and logistics",
              "The candidate's programme, events and coordination with local teams",
            ],
            [
              "Data and reporting",
              "One live file for booths, contacts and volunteers, kept in [Mandata.ai](https://www.barncops.in/mandata) where licensed",
            ],
          ],
        },
        {
          kind: "p",
          text: "Every desk has a named owner. Decisions that belong to the principal are listed in advance, so routine matters are settled in the room and only real decisions reach the candidate.",
        },
      ],
    },
    {
      title: "Campaign war room management: the daily rhythm",
      blocks: [
        {
          kind: "ul",
          items: [
            "**Morning review.** Overnight reports, news and social media are reviewed. The room lists booths behind plan and sets the day's tasks.",
            "**Daytime tracking.** Field, media and scheduling desks report progress and problems as they come up.",
            "**Rapid response.** Attacks, rumours and opposition claims are checked and answered on an agreed clock. In our work with senior principals, the room has worked on a 72-hour narrative cycle, where the day's coverage set the line for the next round of speeches and posts.",
            "**Nightly write-back.** Field contacts, volunteer movement and booth status are written back the same night.",
            "**Evening close.** The room reviews the day and prepares the next morning's list.",
            "**Weekly memo.** The principal gets a one-page decision memo each week.",
          ],
        },
      ],
    },
    {
      title: "Real-time constituency monitoring",
      blocks: [
        {
          kind: "p",
          text: "The war room needs a current picture of the constituency. We track:",
        },
        {
          kind: "ul",
          items: [
            "booth-wise field coverage and contacts",
            "volunteer and worker movement",
            "local issues and complaints raised by residents",
            "news coverage and social media sentiment",
            "opposition activity and events",
          ],
        },
        {
          kind: "p",
          text: "[Mandata.ai](/mandata) keeps booths, households, contacts and field notes in one system with named logins, so the room can see which booths moved and what to do before noon. For seat history and past results, the room uses the [Barnstorm Election Atlas](https://atlas.barncops.in/), which holds every Lok Sabha and Vidhan Sabha result since 1952, and [Ask Sarathi](https://atlas.barncops.in/ask-sarathi/) on WhatsApp for quick questions.",
        },
      ],
    },
    {
      title: "Polling-day war room",
      blocks: [
        {
          kind: "p",
          text: "On polling day the war room works as the control room. It checks that booth agents are in place, follows turnout reports through the day, and sends the field team to booths where voting by supporters is slow. Our own app monitors voting at the booth and generates voter slips for the booth team. It is a voter ID lookup for the booth team, and it is not an official voter ID.",
        },
      ],
    },
    {
      title: "War rooms we have run",
      blocks: [
        {
          kind: "ul",
          items: [
            "**Jammu & Kashmir.** An opposition war room across 25 target assembly seats ran counter-narrative, media disruption and booth mobilisation as one file, without the support of a constituency office.",
            "**BJP Madhya Pradesh.** Ground war room and booth file.",
            "**Panipat City, Haryana.** Two consecutive urban assembly cycles run as one room, with media and social command, booth management against the roll, and real-time voter and volunteer tracking. That tracking layer was later productised as Mandata.ai.",
            "**Shri Shivraj Singh Chouhan.** High-frequency media sentiment analysis and narrative alignment during critical electoral phases, run as war-room command.",
          ],
        },
        {
          kind: "p",
          text: "Read the full [mandates](/work) and [track record](/track-record). Methods stay confidential.",
        },
      ],
    },
    {
      title: "When to set up a war room",
      blocks: [
        {
          kind: "p",
          text: "A race command usually runs 90 to 180 days. Setting up the war room early gives time to build the booth file, agree decision rights and test the message. Closer to polling day the work becomes mostly logistics, and we say so at intake if the timeline is already tight.",
        },
        {
          kind: "p",
          text: "You can hire us to set up and run the full war room, to place a named strategic chair in your existing war room, or to run one desk such as rapid response or booth reporting. See [election campaign management](/election-campaign-management) for the full campaign.",
        },
      ],
    },
    {
      title: "How to start",
      blocks: [
        {
          kind: "p",
          text: "Send a confidential brief with the seat, the election date and the team you have today. A director reviews it, and we hold a short call with the principals before sending a one-page proposal.",
        },
        ...CONTACT_LINES,
      ],
    },
  ],
  faqTitle: "Frequently asked questions",
  faqs: [
    {
      q: "What is an election war room?",
      a: "An election war room is the central team that runs a campaign day to day. It collects reports from the field, research and media teams, makes daily decisions, handles rapid response and briefs the candidate.",
    },
    {
      q: "What does election war room setup involve?",
      a: "It involves choosing the room and tools, naming a war room lead and desk owners, agreeing which decisions belong to the principal, setting up the booth file and reporting, and fixing the daily meeting and reporting times.",
    },
    {
      q: "How many people does a war room need?",
      a: "It depends on the seat and the size of the campaign. A small assembly campaign can run with a lead and a few desk owners, while a larger campaign or a party unit needs separate field, research, media and scheduling desks. We propose a team after reviewing the seat.",
    },
    {
      q: "What is real-time constituency monitoring?",
      a: "It is tracking what is happening in the constituency as it happens: booth-wise field coverage, volunteer movement, local issues, news and social media sentiment, and opposition activity, so the war room can act the same day.",
    },
    {
      q: "How does the war room handle attacks and rumours?",
      a: "The media and social desk checks the claim, prepares a response and gets approval from the named decision maker. Responses follow an agreed clock so the campaign answers quickly and consistently.",
    },
    {
      q: "What does the war room do on polling day?",
      a: "It works as the control room: it checks booth agents are in place, follows turnout through the day and sends teams to booths where voting by supporters is slow.",
    },
    {
      q: "Can you run a war room for a party across several seats?",
      a: "Yes. We have run an opposition war room across 25 target assembly seats in Jammu & Kashmir, and we work with party units that need common reporting across seats.",
    },
    {
      q: "Which tool does the war room use for data?",
      a: "Where licensed, the war room uses Mandata.ai, our constituency management platform, which keeps booths, households, contacts and field notes in one system with named logins and same-night write-back.",
    },
  ],
  closing: [
    { label: "Send a confidential brief →", href: "/contact" },
    { label: "Explore Mandata.ai", href: "/mandata" },
    { label: "Election Atlas", href: "https://atlas.barncops.in/" },
  ],
  related: [
    { label: "Election campaign management", href: "/election-campaign-management" },
    { label: "Booth management", href: "/booth-management" },
    { label: "Political intelligence", href: "/political-intelligence" },
    { label: "Political consulting", href: "/political-consulting" },
    { label: "Political social media management", href: "/political-social-media-management" },
  ],
  breadcrumbs: [
    ["Services", "/advisory"],
    ["Election war room", "/election-war-room"],
  ],
  service: {
    name: "Election war room setup and management",
    serviceType: "Election war room management",
    description:
      "Election war room setup and management for campaigns in India: named decision rights, field, research, media and scheduling desks, daily rhythm, real-time constituency monitoring, rapid response, weekly decision memo and a polling-day control room.",
    audienceType: AUDIENCE,
    relatedSoftware: "Mandata.ai",
  },
};
