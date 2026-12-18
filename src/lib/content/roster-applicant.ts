export type RoleStatus = "open" | "filled" | "paused" | "talent_pool";

export type ReadBeforeBlock = {
  intro: string;
  requirement: string;
  goodFit: string[];
  doNotApply: string[];
  footer: string;
};

export const ROSTER_STATUS_UPDATED = "2026-12-18";

export const TALENT_POOL_FORM_OPTION = "Talent pool (internships and future openings)";

const STATUS: Record<string, RoleStatus> = {
  "political-research-analyst": "open",
  "political-data-analyst": "open",
  "ai-backend-engineer": "open",
  "cluster-manager-election-field": "open",
  "political-social-media-manager": "open",
  "political-graphic-designer": "open",
  "political-video-editor": "open",
  "political-content-writer": "talent_pool",
  "business-development-associate": "open",
  "mandata-deployment-specialist": "open",
  "political-research-intern": "talent_pool",
  "election-data-analyst-intern": "talent_pool",
};

/** Exact form dropdown labels (F1) for pre-filled apply links. */
export const FORM_OPTION_BY_SLUG: Record<string, string> = {
  "political-research-analyst": "Political Research Analyst",
  "political-data-analyst": "Political Data Analyst",
  "ai-backend-engineer": "AI Backend Engineer (Python)",
  "cluster-manager-election-field": "Cluster Manager (Election Field Operations)",
  "political-social-media-manager": "Political Social Media Manager",
  "political-graphic-designer": "Graphic Designer (Political Campaigns)",
  "political-video-editor": "Video Editor (Political Campaigns)",
  "political-content-writer": "Political Content Writer (Hindi and English)",
  "business-development-associate": "Business Development Associate",
  "mandata-deployment-specialist": "Mandata Deployment Specialist",
};

/** Line under the badge on role pages. */
export const REQUIRED_EXPERIENCE_BY_SLUG: Record<string, string> = {
  "political-research-analyst":
    "Required experience: 4 to 5 years in political research, election research or similar research work.",
  "political-data-analyst": "4–5 years in election data analysis or on-ground field work.",
  "ai-backend-engineer": "Required experience: 2 to 4 years building production Python backends.",
  "cluster-manager-election-field":
    "Required: at least 2 years of experience. Location: Bhopal, Haryana, Odisha or Hyderabad (Telangana).",
  "political-social-media-manager": "Required experience: 4 to 5 years in social media management.",
  "political-graphic-designer": "Required experience: 4 to 5 years in graphic design.",
  "political-video-editor": "Required experience: 4 to 5 years in video editing.",
  "political-content-writer": "Required experience: 4 to 5 years in content writing.",
  "business-development-associate": "Required experience: 4 to 5 years in business development or sales.",
  "mandata-deployment-specialist":
    "Required experience: 3 years or more in training users, software deployment or operations.",
};

/** Shorter line on /roster index table. */
export const TABLE_EXPERIENCE_BY_SLUG: Record<string, string> = {
  "political-research-analyst": "Required experience: 4 to 5 years",
  "political-data-analyst": "Required experience: 4 to 5 years field experience",
  "ai-backend-engineer": "Required experience: 2 to 4 years",
  "cluster-manager-election-field":
    "Choose your location: Bhopal (MP), Haryana, Odisha or Hyderabad (Telangana)",
  "business-development-associate": "Required experience: 4 to 5 years",
  "mandata-deployment-specialist": "Required experience: 3 years",
  "political-social-media-manager": "4 to 5 years",
  "political-graphic-designer": "4 to 5 years",
  "political-video-editor": "4 to 5 years",
  "political-content-writer": "4 to 5 years",
};

export const SCREENING_APPLY_LINE =
  "Every application needs the screening answers and a link to your work. Applications without them are not reviewed. By email, put the role name in the subject, answer the screening questions from this page in 3 to 5 lines, and add your work link.";

export const TALENT_POOL_SECTION_COPY = {
  heading: "Talent pool",
  body:
    "Applying for this role? Use the Apply button at the top. If you want us to keep your profile for future roles, join our talent pool. We contact talent pool profiles when a matching role opens.",
};

export const INTERN_TALENT_POOL_NOTICE: Record<
  string,
  { title: string; body: string; altRoleSlug: string; altRoleLabel: string }
> = {
  "political-research-intern": {
    title: "Talent pool: Political Research Intern",
    body:
      "We are not hiring Political Research Interns right now. This internship is in our talent pool. Join the talent pool with your CV and a link to your work, and we will contact you when an internship opens.",
    altRoleSlug: "political-research-analyst",
    altRoleLabel: "Political Research Analyst",
  },
  "election-data-analyst-intern": {
    title: "Talent pool: Election Data Analyst Intern",
    body:
      "We are not hiring Election Data Analyst Interns right now. This internship is in our talent pool. Join the talent pool with your CV and a link to your work, and we will contact you when an internship opens.",
    altRoleSlug: "political-data-analyst",
    altRoleLabel: "Political Data Analyst",
  },
};

export const WHO_TALENT_POOL_INTERN =
  "This internship is for students and recent graduates. Most of our analysts started on this track. Already have work experience? See the full-time role instead.";

export const WHO_TALENT_POOL_EXPERIENCED =
  "We look for experienced writers for this role. Freshers can register too. We shortlist on the experience shown on this page.";

export const INTERN_FAQ = {
  q: "Is this internship open right now?",
  a: "No. This internship is in our talent pool. Join the talent pool and we will contact you when it opens.",
};

export const ROLE_APPLICANT_FAQS: Record<string, { q: string; a: string }[]> = {
  "political-content-writer": [
    {
      q: "Is there any writing jobs work from home at BarnCops?",
      a: "Yes. The Political Content Writer (Hindi and English) role can be done from the Bhopal office or 100% work from home anywhere in India. It is political campaign writing for election campaigns, in Hindi and English, and it needs 4 to 5 years of content writing experience.",
    },
    {
      q: "Who is hiring Hindi content writers?",
      a: "Barnstorm Co-operations (BarnCops) works with political content writers who write in Hindi and English for election campaigns. This role is in our Talent Pool for the 2027 election cycle. We look for 4 to 5 years of experience and Hindi political or current-affairs writing samples.",
    },
    {
      q: "Can I register if I write blogs or SEO articles?",
      a: "Yes, you can register. We shortlist writers with 4 to 5 years of experience, an interest in politics and Hindi political writing samples.",
    },
    {
      q: "What do I need to send to join the Talent Pool?",
      a: "Your CV link, a writing sample link, and the answers in the form.",
    },
  ],
  "political-social-media-manager": [
    {
      q: "What is a social media manager job?",
      a: "A social media manager plans, writes and publishes posts for social media pages, replies to the audience, and reports on reach and engagement. At BarnCops, the Political Social Media Manager does this for candidate and campaign pages, including rapid response during elections. It is political campaign work.",
    },
    {
      q: "Who is hiring social media managers?",
      a: "Barnstorm Co-operations (BarnCops) hires a Political Social Media Manager for its Narrative Team in the Bhopal office. The role needs 4 to 5 years of social media management experience.",
    },
    {
      q: "Is this a work from home social media job?",
      a: "No. This role is based in the Bhopal office.",
    },
  ],
  "political-graphic-designer": [
    {
      q: "What does a political graphic designer do?",
      a: "A political graphic designer makes social posts, posters, banners and campaign identities for candidates and parties, in Hindi and English, often on same-day deadlines.",
    },
    {
      q: "How much experience does this role need?",
      a: "4 to 5 years in graphic design, plus a portfolio link.",
    },
  ],
  "political-video-editor": [
    {
      q: "What does a political video editor do?",
      a: "A political video editor cuts reels, speech clips and campaign films for election campaigns, adds Hindi and English subtitles, and often delivers edits the same day footage is shot.",
    },
    {
      q: "How much experience does this role need?",
      a: "4 to 5 years in video editing, plus a showreel or portfolio link.",
    },
  ],
  "political-research-analyst": [
    {
      q: "What does a political research analyst do?",
      a: "A political research analyst studies a constituency before and during a campaign: past results, local issues, community mix, candidate records and local news, and writes sourced briefs for the campaign team.",
    },
    {
      q: "How much experience does this role need?",
      a: "4 to 5 years in political research, election research or similar research work.",
    },
  ],
  "political-data-analyst": [
    {
      q: "What does a political data analyst do?",
      a: "A political data analyst cleans booth-wise results, electoral roll data and survey data, and builds win numbers, swing models and target booth lists for election campaigns.",
    },
    {
      q: "How much experience does this role need?",
      a: "4 to 5 years of field experience in data analysis or election data.",
    },
  ],
  "ai-backend-engineer": [
    {
      q: "How much experience does the AI Backend Engineer role need?",
      a: "2 to 4 years building production Python backends, plus a GitHub profile or live project link.",
    },
    {
      q: "Can freshers apply for the AI Backend Engineer role?",
      a: "This role needs 2 to 4 years of professional backend experience. Freshers and students can join our talent pool for internships.",
    },
  ],
  "cluster-manager-election-field": [
    {
      q: "What does a cluster manager do in an election campaign?",
      a: "A cluster manager runs the ground campaign across a group of assembly segments: booth teams, volunteers, voter outreach and daily reports to the war room.",
    },
    {
      q: "Which locations are open for Cluster Manager?",
      a: "Bhopal (MP), Haryana, Odisha and Hyderabad (Telangana). Pick one in the application form.",
    },
  ],
  "business-development-associate": [
    {
      q: "How much experience does the Business Development Associate role need?",
      a: "4 to 5 years in business development, sales or client acquisition.",
    },
  ],
  "mandata-deployment-specialist": [
    {
      q: "How much experience does the Mandata Deployment Specialist role need?",
      a: "At least 3 years in training users, software deployment or operations.",
    },
  ],
};

export const READ_BEFORE_BY_SLUG: Record<string, ReadBeforeBlock> = {
  "political-research-analyst": {
    intro:
      "This is a political research job. You will build seat profiles, opposition research and issue maps from public records, past results, local news and field reports.",
    requirement: "Required experience: 4 to 5 years in political research, election research or similar research work.",
    goodFit: [
      "Have 4 to 5 years of research experience and can share a research brief or report you wrote.",
      "Follow elections and can explain who decides a seat and why.",
      "Read Hindi and English sources well and write clear, sourced briefs.",
      "Can travel to campaign constituencies from the Bhopal office.",
    ],
    doNotApply: [
      "Have less than 4 years of research experience.",
      "Want a fully remote research job. This role is Bhopal office with field travel.",
      "Have no interest in elections or Indian politics.",
      "Cannot share a link to your research work.",
    ],
    footer:
      "Every application needs the screening answers and a link to your work. Applications without them are not reviewed.",
  },
  "political-data-analyst": {
    intro:
      "This is an election data job. You will work with booth-wise results, electoral rolls, survey data and the Election Atlas to build win numbers, swing models and target booth lists.",
    requirement: "Required experience: 4 to 5 years of field experience in data analysis or election data.",
    goodFit: [
      "Have 4 to 5 years of field experience in data analysis or election data.",
      "Use SQL and Python (pandas) or R well, plus strong Excel.",
      "Can share a link to one piece of analysis you did.",
      "Can explain a chart to a non-technical candidate in two sentences.",
      "Read Hindi well enough to work with Hindi-language data.",
    ],
    doNotApply: [
      "Have less than 4 years of field experience.",
      "Do not work with SQL or Python/R.",
      "Want data entry or MIS reporting work.",
      "Cannot share a link to your analysis.",
    ],
    footer:
      "Every application needs the screening answers and a link to your work. Applications without them are not reviewed.",
  },
  "ai-backend-engineer": {
    intro:
      "This is a backend engineering job on election data and AI products: mandata.ai, the Election Atlas and Ask Sarathi.",
    requirement: "Required experience: 2 to 4 years building production Python backends.",
    goodFit: [
      "Have 2 to 4 years building production Python backends.",
      "Are strong in SQL (PostgreSQL) and API design.",
      "Have shipped at least one LLM feature to real users.",
      "Can share a GitHub profile with real projects, or a live project link.",
      "Handle sensitive data carefully.",
    ],
    doNotApply: [
      "Have less than 2 years of professional backend experience, or are a fresher.",
      "Are a student applying for an internship. Internships are in our talent pool.",
      "Have only done tutorials or coursework and no production backend.",
      "Cannot share a GitHub or project link.",
    ],
    footer:
      "Every application needs the screening answers and a GitHub or project link. Applications without them are not reviewed.",
  },
  "cluster-manager-election-field": {
    intro:
      "This is a field job in election campaigns. You will run the ground campaign across a cluster of assembly segments, lead booth teams and send daily reports to the war room.",
    requirement:
      "Locations open: Bhopal (MP), Haryana, Odisha, Hyderabad (Telangana). You must pick one location in the application form.",
    goodFit: [
      "Can work in one of the four locations above and know that ground well.",
      "Have field experience in elections, NGOs, sales or operations.",
      "Can travel and stay in the field during the campaign.",
      "Speak fluent Hindi and can manage a team.",
    ],
    doNotApply: [
      "Cannot work in any of the four locations.",
      "Want an office or work from home job.",
      "Cannot travel or stay in the field.",
    ],
    footer:
      "Every application needs the screening answers, your location choice and a link to your work. Applications without them are not reviewed.",
  },
  "political-social-media-manager": {
    intro:
      "This is a political social media manager job. You will run candidate and campaign pages, plan daily posts, and handle rapid response when an opponent attacks. The role is based in the Bhopal office.",
    requirement: "Required experience: 4 to 5 years in social media management.",
    goodFit: [
      "Have 4 to 5 years managing social media pages and can share links to pages or posts you managed.",
      "Follow Indian politics closely and understand how fast a political story moves.",
      "Write well in Hindi and English for social media.",
      "Have good judgement about what not to post.",
      "Can work from the Bhopal office, including long days in election season.",
    ],
    doNotApply: [
      "Have less than 4 years of social media management experience.",
      "Want a remote or work from home social media job. This role is in the Bhopal office.",
      "Have only worked on lifestyle, fashion or product brand pages and have no interest in politics.",
      "Cannot share links to pages or posts you have run.",
    ],
    footer:
      "Every application needs the screening answers and a link to your work. Applications without them are not reviewed.",
  },
  "political-graphic-designer": {
    intro:
      "This is a political campaign design job. You will make social posts, posters, banners and campaign identities in Hindi and English for live election campaigns, often on tight deadlines.",
    requirement: "Required experience: 4 to 5 years in graphic design.",
    goodFit: [
      "Have 4 to 5 years in graphic design and a portfolio with social and print work.",
      "Can set Hindi text in Devanagari cleanly.",
      "Can turn around creatives the same day during rapid response.",
      "Follow politics or have done campaign, news or advocacy design.",
    ],
    doNotApply: [
      "Have less than 4 years of design experience.",
      "Cannot share a portfolio link.",
      "Cannot work with Hindi typography.",
    ],
    footer:
      "Every application needs the screening answers and a portfolio link. Applications without them are not reviewed.",
  },
  "political-video-editor": {
    intro:
      "This is a political campaign video editing job. You will cut reels, speech clips and campaign films for live election campaigns, often the same day footage is shot.",
    requirement: "Required experience: 4 to 5 years in video editing.",
    goodFit: [
      "Have 4 to 5 years in video editing and a portfolio of short-form and long-form edits.",
      "Edit in Premiere Pro, Final Cut or DaVinci Resolve.",
      "Can add Hindi subtitles.",
      "Can deliver fast edits under election deadlines.",
    ],
    doNotApply: [
      "Have less than 4 years of video editing experience.",
      "Cannot share a showreel or portfolio link.",
      "Cannot work with Hindi subtitles.",
    ],
    footer:
      "Every application needs the screening answers and a showreel or portfolio link. Applications without them are not reviewed.",
  },
  "political-content-writer": {
    intro:
      "This Talent Pool is for political content writers. When a mandate opens, you will write for election campaigns: social posts, reel scripts, speeches and explainers in Hindi and English, often on the same day news breaks.",
    requirement: "Required experience: 4 to 5 years in content writing.",
    goodFit: [
      "Have 4 to 5 years in content writing.",
      "Follow Indian politics and elections, and enjoy writing about them.",
      "Write strong Hindi in Devanagari, including political posts, speeches or scripts.",
      "Can send 2 or 3 writing samples, and at least one is political or on current affairs, in Hindi.",
      "Check facts before you write, and meet same-day deadlines.",
      "Can work fast in election season, including evenings and weekends when needed.",
    ],
    doNotApply: [
      "Have less than 4 years of content writing experience.",
      "Are looking for general content writing jobs, blog writing, SEO articles for brands, or product descriptions.",
      "Do not follow politics or have no interest in elections.",
      "Cannot write in Hindi.",
      "Cannot share a writing sample link.",
    ],
    footer:
      "Every Talent Pool registration needs the form answers and a writing sample link. Registrations without them are not reviewed.",
  },
  "business-development-associate": {
    intro:
      "This is a business development job in political consulting. You will take political consulting, election campaign management, political social media management and Mandata AI to candidates, parties and sitting MLAs. The role is based in the Bhopal office with regular client travel.",
    requirement: "Required experience: 4 to 5 years in business development or sales.",
    goodFit: [
      "Have 4 to 5 years in business development, sales or client acquisition.",
      "Speak and write Hindi and English well on calls and in proposals.",
      "Track every lead and follow through.",
      "Can travel to meet clients on short notice in campaign season.",
    ],
    doNotApply: [
      "Have less than 4 years in business development or sales.",
      "Want a work from home sales job.",
      "Are looking for telecalling or call centre work.",
      "Are not comfortable meeting political leaders and their teams.",
    ],
    footer:
      "Every application needs the screening answers and a link to your work. Applications without them are not reviewed.",
  },
  "mandata-deployment-specialist": {
    intro:
      "This is a deployment and training job for Mandata AI, our constituency management platform. You will set it up in MLA and candidate offices, train their teams, and stay until it is used every day.",
    requirement: "Required experience: 3 years or more in training users, software deployment or operations.",
    goodFit: [
      "Have at least 3 years training users, deploying software, or running operations.",
      "Explain a new tool clearly in Hindi and English.",
      "Are patient with busy constituency offices.",
      "Can travel to constituency offices, sometimes for several days.",
    ],
    doNotApply: [
      "Have less than 3 years of relevant experience.",
      "Want a coding or engineering job. This role does not write production code.",
      "Want a work from home job.",
      "Cannot travel to constituency offices.",
    ],
    footer:
      "Every application needs the screening answers and a link to your work. Applications without them are not reviewed.",
  },
};

export function rosterStatus(slug: string): RoleStatus {
  return STATUS[slug] ?? "open";
}

export const TALENT_POOL_BADGE =
  "Talent Pool · 2027 Election Cycle Intake. Shortlisted profiles are contacted when a mandate opens.";

export function isOpenRole(slug: string): boolean {
  return rosterStatus(slug) === "open";
}

export function statusBadgeText(status: RoleStatus): string {
  return status === "open" ? "Open: apply now" : TALENT_POOL_BADGE;
}

export function indexBadgeText(slug: string): string {
  return isOpenRole(slug) ? "Open" : TALENT_POOL_BADGE;
}

export function roleFaqs(slug: string, existing?: { q: string; a: string }[]) {
  const extra = ROLE_APPLICANT_FAQS[slug] ?? [];
  const intern = !isOpenRole(slug) && INTERN_TALENT_POOL_NOTICE[slug] ? [INTERN_FAQ] : [];
  const base = existing ?? [];
  const seen = new Set<string>();
  const out: { q: string; a: string }[] = [];
  for (const f of [...base, ...extra, ...intern]) {
    if (seen.has(f.q)) continue;
    seen.add(f.q);
    out.push(f);
  }
  return out;
}

export function faqPageJsonLd(faqs: { q: string; a: string }[]) {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}