import { Link, createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/layout/page-hero";
import {
  TABLE_EXPERIENCE_BY_SLUG,
  indexBadgeText,
  isOpenRole,
} from "@/lib/content/roster-applicant";
import {
  BHOPAL_ADDRESS_TEXT,
  BHOPAL_POSTAL_ADDRESS,
  ROSTER_EMAIL,
  ROSTER_FORM,
  ROSTER_LINKEDIN,
  ROSTER_URL,
  SITE,
  formTalentPool,
  mailtoFor,
} from "@/lib/content/roster";
import { alternateLinks } from "@/lib/seo";

const TITLE = "Careers at BarnCops: Political Consulting Jobs in India";
const DESCRIPTION =
  "Political consulting jobs and internships at BarnCops, Bhopal — live war-room work for research and data analysts, AI engineers, cluster managers, social media and creative roles, plus business development and Mandata AI deployment.";

type RoleLink = { slug: string; label: string };

const UNITS: { unit: string; does: string; roles: RoleLink[]; where: string }[] = [
  {
    unit: "Political Intelligence Unit",
    does: "Know the seat before the campaign does: profiles, opposition research, daily briefs",
    roles: [{ slug: "political-research-analyst", label: "Political Research Analyst" }],
    where: "Bhopal office + field travel",
  },
  {
    unit: "Data Analysis Unit",
    does: "Turn booth results and rolls into swing models the war room can use",
    roles: [{ slug: "political-data-analyst", label: "Political Data Analyst" }],
    where: "Bhopal office or work from home",
  },
  {
    unit: "AI Backend Engineering",
    does: "Build the Python APIs and AI behind Mandata AI and the Election Atlas",
    roles: [{ slug: "ai-backend-engineer", label: "AI Backend Engineer (Python)" }],
    where: "Work from home (India) or Bhopal office",
  },
  {
    unit: "Cluster Managers (Field)",
    does: "Own the ground game across a cluster of seats. Still hiring for specific places",
    roles: [{ slug: "cluster-manager-election-field", label: "Cluster Manager, Election Field Operations" }],
    where: "Field-based in campaign geographies",
  },
  {
    unit: "Business Development",
    does: "Open doors for political consulting, election campaign management, political social media management and Mandata AI",
    roles: [{ slug: "business-development-associate", label: "Business Development Associate" }],
    where: "Bhopal office + client travel",
  },
  {
    unit: "Mandata AI",
    does: "Get Mandata AI onto an MLA's desk and keep it in daily use",
    roles: [{ slug: "mandata-deployment-specialist", label: "Mandata Deployment Specialist" }],
    where: "Bhopal office + constituency travel",
  },
];

const CREATIVE_SQUAD: { slug: string; label: string; where: string }[] = [
  {
    slug: "political-social-media-manager",
    label: "Political Social Media Manager",
    where: "Bhopal office",
  },
  {
    slug: "political-graphic-designer",
    label: "Graphic Designer (Political Campaigns)",
    where: "Bhopal office or work from home",
  },
  {
    slug: "political-video-editor",
    label: "Video Editor (Political Campaigns)",
    where: "Bhopal office or work from home",
  },
  {
    slug: "political-content-writer",
    label: "Political Content Writer (Hindi and English)",
    where: "Bhopal office or work from home",
  },
];

const WHY: { lead: string; body: ReactNode }[] = [
  {
    lead: "Real campaigns, real stakes.",
    body: "No classroom case. You walk into live assembly and Lok Sabha election campaigns, and the brief you finish today can be on a candidate's desk this week.",
  },
  {
    lead: "Election data at depth.",
    body: (
      <>
        You will work with the <a href="https://atlas.barncops.in/">Barnstorm Election Atlas</a>: every Lok Sabha and
        Vidhan Sabha result since 1952, and more than 90 million elector records our teams have already processed.
        That is the floor under your feet, not a slide in a pitch.
      </>
    ),
  },
  {
    lead: "AI that ships.",
    body: (
      <>
        Campaigns actually open what we build. <Link to="/mandata">Mandata AI</Link> is the constituency operating
        platform; Ask Sarathi is the AI election analyst on the Atlas. If you build it or deploy it, you will see it
        used on a live desk — not only in a demo.
      </>
    ),
  },
  {
    lead: "Bhopal base, field reach, remote where it works.",
    body: "The office is in Bhopal. The work is not only there. Field teams move with the campaign states, and some roles can be done fully from home. The role page will tell you which, before you apply.",
  },
  {
    lead: "Small teams, direct access.",
    body: "No long chain of notes. Here, careers in political consulting mean you are in the room with the founder and the war-room leads — not in a back office waiting for instructions.",
  },
];

const PROCESS: { lead: string; body: string }[] = [
  { lead: "Apply.", body: "Form or email, about 8 minutes. No long portal." },
  {
    lead: "Screening call (about 20 minutes).",
    body: "We talk about your work, when you can start, and the languages you can actually work in.",
  },
  {
    lead: "Role task.",
    body: "A short, real piece of the job: a one-page seat brief, a data clean-up, a small API, three social posts, a client outreach note, or a Mandata AI rollout plan. Not a three-day case study.",
  },
  {
    lead: "Chat with the unit lead and a director.",
    body: "If the task holds, you meet the people you would work with.",
  },
  { lead: "Offer.", body: "If it is a yes, we say so." },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "Does BarnCops hire freshers or interns?",
    a: "Internships are in our talent pool right now. Join the talent pool and we will contact you when an internship opens. Our open roles need the experience shown on each role page.",
  },
  {
    q: "Who is hiring at BarnCops?",
    a: "Barnstorm Co-operations (BarnCops), a political consulting firm in Bhopal, is hiring for political research, election data, AI engineering, field campaign management, creative roles, business development and Mandata AI deployment. Each role page shows the required experience.",
  },
  {
    q: "Do I need to answer screening questions?",
    a: "Yes. Every application needs the screening answers and a link to your work. Applications without them are not reviewed.",
  },
  {
    q: "Where are BarnCops jobs located?",
    a: "Our office is in Bhopal (Bansal One, near Habibganj Railway Station). Political Intelligence works from there, with field travel. Cluster Managers are out in the campaign states. AI Backend, Data Analyst and Creative roles can be the Bhopal office or fully from home in India — the role page says which. Business Development Associate and Mandata Deployment Specialist are Bhopal office plus travel, as stated on each role page.",
  },
  {
    q: "Do I need to support a political party to work here?",
    a: "No. You do not need a party card. You do need professional conduct, and you keep every client's work confidential.",
  },
  {
    q: "Which languages do I need?",
    a: "Hindi and English will get you through most roles. Field and content roles may need the language of the campaign state — bring it if you have it.",
  },
  {
    q: "How long does the hiring process take?",
    a: "Five steps: apply, screening call, role task, a chat with the unit lead, offer. We move as fast as the work allows.",
  },
  {
    q: "How do I apply for a political consulting job at BarnCops?",
    a: "Fill the BarnCops application form linked on this page, or email your CV to lead@barncops.in with the role name in the subject line.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": SITE + "/#org",
      name: "Barnstorm Co-operations",
      alternateName: "BarnCops",
      url: SITE,
      logo: SITE + "/icons/icon-512.png",
      address: BHOPAL_POSTAL_ADDRESS,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
        { "@type": "ListItem", position: 2, name: "The Roster", item: ROSTER_URL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export const Route = createFileRoute("/roster/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: ROSTER_URL },
    ],
    links: [{ rel: "canonical", href: ROSTER_URL }, ...alternateLinks(ROSTER_URL)],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Roster,
});

const SECTION = "relative z-10 mx-auto max-w-7xl px-6 py-16 md:px-12 md:py-20";
const PROSE = "max-w-3xl text-sm leading-relaxed text-muted sm:text-base [&_a]:text-fg [&_a]:underline-offset-4 hover:[&_a]:underline";
const TH = "border-b border-border px-4 py-3 text-left font-mono text-xs uppercase tracking-wide text-subtle";
const TD = "border-b border-border px-4 py-4 align-top text-sm leading-relaxed text-muted";
const ROLE_LINK = "text-fg underline-offset-4 hover:underline";

function RoleBadge({ slug }: { slug: string }) {
  if (isOpenRole(slug)) {
    return (
      <span className="font-mono text-[10px] uppercase tracking-wide text-accent">{indexBadgeText(slug)}</span>
    );
  }
  return <span className="text-xs text-accent">{indexBadgeText(slug)}</span>;
}

function Roster() {
  return (
    <main>
      <PageHero
        kicker="Careers · The Roster"
        title="The Roster: political consulting jobs at BarnCops"
        lede="We don't hire employees. We deploy political operatives and data architects. If you belong in a war room, this is where you start."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <a href="#roles">See open roles</a>
          </Button>
          <Button asChild variant="secondary">
            <a href={ROSTER_FORM} target="_blank" rel="noreferrer noopener" data-roster-apply="">
              Apply to BarnCops
            </a>
          </Button>
          <Button asChild variant="secondary">
            <a href={ROSTER_LINKEDIN} target="_blank" rel="noreferrer noopener" data-roster-linkedin="">
              Follow BarnCops on LinkedIn
            </a>
          </Button>
        </div>
      </PageHero>

      <section className="border-b border-border">
        <div className={SECTION}>
          <div className={`${PROSE} space-y-5`}>
            <p>
              Write to <strong className="text-fg">{ROSTER_EMAIL}</strong>. Not careers@ — that is deliberate. We are
              looking for the person who will own a seat file, a data pipeline, a cluster of booths, a candidate's page.
              If you want a long induction and a quiet corner, this is the wrong room.
            </p>
            <p>
              BarnCops (Barnstorm Co-operations) runs political consulting out of Bhopal, with studios in New Delhi and
              Hyderabad. Since 2019 the work has been live: election strategy, booth-level intelligence, digital
              campaigns and war rooms across 10+ states, 35+ parliamentary constituencies and 200+ assembly segments.
              You will work with our founder and director, <Link to="/shubh-tiwari">Shubh Tiwari</Link> — 13+ years in
              elections and political communication, and still in the room.
            </p>
            <p>
              We are hiring political research analysts, political data analysts, AI backend engineers, field cluster
              managers, a political social media manager and creative staff (graphic designers, video editors and
              content writers), plus a business development associate and a Mandata Deployment Specialist. Internships
              and the Political Content Writer role are in our talent pool for now.
            </p>
            <p>If one of those is you, start below. The form takes about eight minutes.</p>
          </div>
          <nav className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="On this page">
            <a href="#roles" className={ROLE_LINK}>See open roles ↓</a>
            <a href="#talent-pool" className={ROLE_LINK}>Talent pool ↓</a>
            <a href="#process" className={ROLE_LINK}>How we hire ↓</a>
            <a href="#apply" className={ROLE_LINK}>Apply ↓</a>
          </nav>
        </div>
      </section>

      <section className="border-b border-border">
        <div className={SECTION}>
          <h2 className="type-section text-fg">Why work at BarnCops</h2>
          <ul className={`${PROSE} mt-8 space-y-4`}>
            {WHY.map((w) => (
              <li key={w.lead}>
                <strong className="text-fg">{w.lead}</strong> {w.body}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="roles" className="scroll-mt-16 border-b border-border">
        <div className={SECTION}>
          <h2 className="type-section text-fg">Open roles (December 2026)</h2>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse">
              <thead>
                <tr>
                  <th className={TH}>Unit</th>
                  <th className={TH}>What the unit does</th>
                  <th className={TH}>Role</th>
                  <th className={TH}>Where</th>
                </tr>
              </thead>
              <tbody>
                {UNITS.map((u) => (
                  <tr key={u.unit}>
                    <td className={`${TD} font-medium text-fg`}>{u.unit}</td>
                    <td className={TD}>{u.does}</td>
                    <td className={TD}>
                      {u.roles.map((r, i) => (
                        <span key={r.slug} className="block py-2 first:pt-0 last:pb-0">
                          <RoleBadge slug={r.slug} />
                          <br />
                          <Link to="/roster/$role" params={{ role: r.slug }} className={ROLE_LINK}>
                            {r.label}
                          </Link>
                          {TABLE_EXPERIENCE_BY_SLUG[r.slug] ? (
                            <>
                              <br />
                              <span className="text-xs">{TABLE_EXPERIENCE_BY_SLUG[r.slug]}</span>
                            </>
                          ) : null}
                        </span>
                      ))}
                    </td>
                    <td className={TD}>{u.where}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={`${PROSE} mt-6`}>
            <strong className="text-fg">Cluster Managers:</strong> we have already filled several clusters. The role
            stays open for the geographies we still need to cover. If you know that ground, write in.
          </p>
        </div>
      </section>

      <section id="creative-squad" className="scroll-mt-16 border-b border-border">
        <div className={SECTION}>
          <h2 className="type-section text-fg">Creative Squad: Social, Design, Video and Words</h2>
          <p className={`${PROSE} mt-6`}>
            The people behind every post, poster, reel and line voters see in a campaign. All four roles need 4 to 5
            years of experience.
          </p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse">
              <thead>
                <tr>
                  <th className={TH}>Role</th>
                  <th className={TH}>Where</th>
                  <th className={TH}>Required experience</th>
                </tr>
              </thead>
              <tbody>
                {CREATIVE_SQUAD.map((r) => (
                  <tr key={r.slug}>
                    <td className={TD}>
                      <RoleBadge slug={r.slug} />
                      <br />
                      <Link to="/roster/$role" params={{ role: r.slug }} className={ROLE_LINK}>
                        {r.label}
                      </Link>
                    </td>
                    <td className={TD}>{r.where}</td>
                    <td className={TD}>{TABLE_EXPERIENCE_BY_SLUG[r.slug]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="talent-pool" className="scroll-mt-16 border-b border-border">
        <div className={SECTION}>
          <h2 className="type-section text-fg">Talent pool: internships and future openings</h2>
          <div className={`${PROSE} mt-6 space-y-4`}>
            <p>
              Some roles are not open for hiring right now, and we still want to know the good people. Join our talent
              pool and we will contact you when a spot opens.
            </p>
            <p>
              <strong className="text-fg">Internships (talent pool)</strong>
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <Link to="/roster/$role" params={{ role: "political-research-intern" }} className={ROLE_LINK}>
                  Political Research Intern
                </Link>
                , Political Intelligence Unit, Bhopal office
                <br />
                <RoleBadge slug="political-research-intern" />
              </li>
              <li>
                <Link to="/roster/$role" params={{ role: "election-data-analyst-intern" }} className={ROLE_LINK}>
                  Election Data Analyst Intern
                </Link>
                , Data Analysis Unit, Bhopal office or work from home
                <br />
                <RoleBadge slug="election-data-analyst-intern" />
              </li>
            </ul>
            <p>
              <strong className="text-fg">Future openings</strong>
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-fg">Narrative Building Unit: Political Strategist.</strong> The line a campaign
                wins on: the theory of the race, the contrast, the message a booth worker can repeat.
              </li>
            </ul>
            <div className="pt-4">
              <Button asChild>
                <a href={formTalentPool()} target="_blank" rel="noreferrer noopener" data-roster-talent-pool="">
                  Join the talent pool
                </a>
              </Button>
            </div>
            <p>
              Or email your CV and one link to your work to{" "}
              <a href={mailtoFor("Talent pool")} data-roster-apply="talent-pool">
                {ROSTER_EMAIL}
              </a>{" "}
              with the subject &quot;Talent pool: [role or internship]&quot;.
            </p>
          </div>
        </div>
      </section>

      <section id="process" className="scroll-mt-16 border-b border-border">
        <div className={SECTION}>
          <h2 className="type-section text-fg">How we hire</h2>
          <ol className={`${PROSE} mt-8 list-decimal space-y-3 pl-5`}>
            {PROCESS.map((p) => (
              <li key={p.lead}>
                <strong className="text-fg">{p.lead}</strong>
                {p.body ? " " + p.body : null}
              </li>
            ))}
          </ol>
          <p className={`${PROSE} mt-6`}>
            Your application stays inside BarnCops. We do not share your details.
          </p>
        </div>
      </section>

      <section id="apply" className="scroll-mt-16 border-b border-border">
        <div className={SECTION}>
          <h2 className="type-section text-fg">Apply: write to lead@</h2>
          <div className={`${PROSE} mt-6 space-y-5`}>
            <p>Skip the generic cover letter. Name the role. Show the work.</p>
            <ol className="list-decimal space-y-3 pl-5">
              <li>
                <strong className="text-fg">Application form (recommended):</strong>{" "}
                <a href={ROSTER_FORM} target="_blank" rel="noreferrer noopener" data-roster-apply="">
                  Apply to BarnCops →
                </a>
                . Pick your role, add your CV link, answer three short questions about the unit. About 8 minutes, and
                we do read them.
              </li>
              <li>
                <strong className="text-fg">Email:</strong> send your CV to{" "}
                <a href={`mailto:${ROSTER_EMAIL}`} data-roster-apply="">
                  {ROSTER_EMAIL}
                </a>{" "}
                with the role name in the subject line, for example "Political Research Analyst", plus 3–5 lines on why
                you, and a link to your work.
              </li>
            </ol>
            <p>
              After you apply, follow{" "}
              <a href={ROSTER_LINKEDIN} target="_blank" rel="noreferrer noopener" data-roster-linkedin="">
                BarnCops on LinkedIn
              </a>
              .
            </p>
            <p>
              <strong className="text-fg">Visit us:</strong> Barnstorm Co-operations, {BHOPAL_ADDRESS_TEXT}.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className={SECTION}>
          <h2 className="type-section text-fg">Frequently asked questions</h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {FAQS.map((f) => (
              <div key={f.q} className="py-5">
                <h3 className="font-display text-lg tracking-tight text-fg">{f.q}</h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
