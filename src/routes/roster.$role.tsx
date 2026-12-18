import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { ReadBeforeApply, StatusBadge } from "@/components/roster/read-before-apply";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/layout/page-hero";
import {
  INTERN_TALENT_POOL_NOTICE,
  READ_BEFORE_BY_SLUG,
  REQUIRED_EXPERIENCE_BY_SLUG,
  SCREENING_APPLY_LINE,
  TALENT_POOL_SECTION_COPY,
  WHO_TALENT_POOL_EXPERIENCED,
  WHO_TALENT_POOL_INTERN,
  faqPageJsonLd,
  roleFaqs,
  rosterStatus,
  statusBadgeText,
} from "@/lib/content/roster-applicant";
import {
  BHOPAL_ADDRESS_TEXT,
  REMOTE_LINE,
  ROSTER_EMAIL,
  ROSTER_FORM,
  ROSTER_LINKEDIN,
  ROSTER_URL,
  WHO_INTERN,
  employmentText,
  formFor,
  formTalentPool,
  includeJobPostingSchema,
  jobPostingJsonLd,
  locationText,
  mailtoFor,
  roleBreadcrumbJsonLd,
  rosterRole,
  type RosterRole,
} from "@/lib/content/roster";
import { alternateLinks } from "@/lib/seo";

export const Route = createFileRoute("/roster/$role")({
  loader: ({ params }) => {
    const role = rosterRole(params.role);
    if (!role) throw notFound();
    return { role };
  },
  head: ({ loaderData }) => {
    const role = loaderData?.role;
    if (!role) return {};
    const url = `${ROSTER_URL}/${role.slug}`;
    const faqs = roleFaqs(role.slug, role.faqs);
    const faqLd = faqPageJsonLd(faqs);
    const scripts: { type: string; children: string }[] = [
      { type: "application/ld+json", children: JSON.stringify(roleBreadcrumbJsonLd(role)) },
    ];
    if (includeJobPostingSchema(role)) {
      scripts.unshift({
        type: "application/ld+json",
        children: JSON.stringify(jobPostingJsonLd(role)),
      });
    }
    if (faqLd) {
      scripts.push({ type: "application/ld+json", children: JSON.stringify(faqLd) });
    }
    return {
      meta: [
        { title: role.title },
        { name: "description", content: role.description },
        { property: "og:title", content: role.title },
        { property: "og:description", content: role.description },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }, ...alternateLinks(url)],
      scripts,
    };
  },
  component: RolePage,
});

const SECTION = "relative z-10 mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-16 [&>*]:max-w-3xl";
const PROSE = "text-sm leading-relaxed text-muted sm:text-base [&_a]:text-fg [&_a]:underline-offset-4 hover:[&_a]:underline";

function Bullets({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-10">
      <h2 className="font-display text-2xl tracking-tight text-fg">{title}</h2>
      <ul className={`${PROSE} mt-4 list-disc space-y-2 pl-5`}>
        {items.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </div>
  );
}

function languages(role: RosterRole) {
  return role.loc === "field"
    ? "Hindi and English; field roles may need the language of the campaign state"
    : "Hindi and English";
}

function Intro({ text }: { text: string }) {
  const i = text.indexOf("Mandata AI");
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <Link to="/mandata">Mandata AI</Link>
      {text.slice(i + "Mandata AI".length)}
    </>
  );
}

function RolePage() {
  const { role } = Route.useLoaderData();
  const remote = role.loc === "remote_or_bhopal";
  const status = rosterStatus(role.slug);
  const isTalentPool = status !== "open";
  const readBefore = READ_BEFORE_BY_SLUG[role.slug];
  const requiredLine = REQUIRED_EXPERIENCE_BY_SLUG[role.slug];
  const internNotice = INTERN_TALENT_POOL_NOTICE[role.slug];
  const faqs = roleFaqs(role.slug, role.faqs);

  return (
    <main>
      <PageHero
        kicker={`The Roster · ${role.unit}`}
        title={`${role.job}: ${role.heading ?? role.unit}`}
        lede={`${role.unit} · ${locationText(role)} · ${employmentText(role)}`}
      >
        <StatusBadge open={!isTalentPool}>{statusBadgeText(status)}</StatusBadge>
        {requiredLine ? <p className={`${PROSE} mt-2 max-w-2xl`}>{requiredLine}</p> : null}
        <div className="mt-8 flex flex-wrap gap-3">
          {isTalentPool ? (
            <Button asChild>
              <a href={ROSTER_FORM} target="_blank" rel="noreferrer noopener" data-roster-apply={role.slug}>
                Join the Talent Pool: {role.job}
              </a>
            </Button>
          ) : (
            <Button asChild>
              <a href={formFor(role)} target="_blank" rel="noreferrer noopener" data-roster-apply={role.slug}>
                Apply for {role.job}
              </a>
            </Button>
          )}
          <Button asChild variant="secondary">
            <a href={mailtoFor(isTalentPool ? `Talent pool: ${role.job}` : role.job)} data-roster-apply={role.slug}>
              Email {ROSTER_EMAIL}
            </a>
          </Button>
        </div>
      </PageHero>

      <section className="border-b border-border">
        <div className={SECTION}>
          {role.introHeading ? (
            <h2 className="mb-4 font-display text-2xl tracking-tight text-fg">{role.introHeading}</h2>
          ) : null}
          <p className={PROSE}>
            <Intro text={role.intro} />
          </p>

          {internNotice ? (
            <div className="mt-10 rounded-lg border border-border p-6">
              <h2 className="font-display text-xl tracking-tight text-fg">{internNotice.title}</h2>
              <p className={`${PROSE} mt-4`}>{internNotice.body}</p>
              <p className={`${PROSE} mt-4`}>
                If you have 4 to 5 years of{" "}
                {role.slug === "political-research-intern" ? "research" : "field"} experience, see the{" "}
                <Link to="/roster/$role" params={{ role: internNotice.altRoleSlug }} className="text-fg underline">
                  {internNotice.altRoleLabel}
                </Link>{" "}
                role.
              </p>
            </div>
          ) : null}

          {readBefore ? <ReadBeforeApply block={readBefore} talentPool={isTalentPool} /> : null}

          <Bullets title="What you will do" items={role.resp} />
          <Bullets title="Must-haves" items={role.must} />
          <Bullets title="Good to have" items={role.good} />

          <div className="mt-10">
            <h2 className="font-display text-2xl tracking-tight text-fg">
              {isTalentPool ? "Who should register" : "Who should apply"}
            </h2>
            <p className={`${PROSE} mt-4`}>
              {isTalentPool ? (
                role.track === "intern" ? (
                  WHO_TALENT_POOL_INTERN
                ) : (
                  WHO_TALENT_POOL_EXPERIENCED
                )
              ) : role.who ? (
                role.who
              ) : role.track === "intern" ? (
                WHO_INTERN
              ) : (
                <>
                  We hire experienced professionals for this role. Freshers may apply, but we usually hire through our{" "}
                  <Link to="/roster" hash="talent-pool">
                    talent pool
                  </Link>
                  .
                </>
              )}
            </p>
          </div>

          <div className="mt-10">
            <h2 className="font-display text-2xl tracking-tight text-fg">Location and terms</h2>
            <ul className={`${PROSE} mt-4 space-y-2`}>
              <li>
                <strong className="text-fg">Location:</strong> {locationText(role)}
                {remote ? `. ${REMOTE_LINE}` : null}
              </li>
              <li>
                <strong className="text-fg">Office address:</strong> {BHOPAL_ADDRESS_TEXT}
              </li>
              {role.track === "intern" && !isTalentPool ? (
                <li>
                  <strong className="text-fg">Experience:</strong> Students and recent graduates
                </li>
              ) : role.experience ? (
                <li>
                  <strong className="text-fg">Experience:</strong> {role.experience}
                </li>
              ) : null}
              <li>
                <strong className="text-fg">Languages:</strong> {languages(role)}
              </li>
              <li>
                <strong className="text-fg">Employment type:</strong> {employmentText(role)}
              </li>
            </ul>
          </div>

          <div id="apply" className="mt-10 scroll-mt-16">
            <h2 className="font-display text-2xl tracking-tight text-fg">
              {isTalentPool ? "How to register" : "How to apply"}
            </h2>
            {isTalentPool ? (
              <p className={`${PROSE} mt-4`}>
                Register for the Talent Pool through the{" "}
                <a href={ROSTER_FORM} target="_blank" rel="noreferrer noopener" data-roster-apply={role.slug}>
                  form
                </a>
                . Or email your CV to{" "}
                <a href={mailtoFor(`Talent pool: ${role.job}`)} data-roster-apply={role.slug}>
                  {ROSTER_EMAIL}
                </a>{" "}
                with the subject &quot;Talent pool: {role.job}&quot;.
              </p>
            ) : (
              <>
                <p className={`${PROSE} mt-4`}>
                  At BarnCops you don't join a department. You take charge of a piece of a campaign, which is why our
                  hiring address is <strong className="text-fg">lead@</strong>.
                </p>
                <p className={`${PROSE} mt-4`}>{SCREENING_APPLY_LINE}</p>
                <ol className={`${PROSE} mt-4 list-decimal space-y-3 pl-5`}>
                  <li>
                    <strong className="text-fg">Apply through the form (recommended):</strong>{" "}
                    <a href={formFor(role)} target="_blank" rel="noreferrer noopener" data-roster-apply={role.slug}>
                      Apply for {role.job}
                    </a>
                    . It takes about 8 minutes.
                  </li>
                  <li>
                    <strong className="text-fg">Or email</strong> your CV to{" "}
                    <a href={mailtoFor(role.job)} data-roster-apply={role.slug}>
                      {ROSTER_EMAIL}
                    </a>{" "}
                    with the subject line <strong className="text-fg">&quot;{role.job}&quot;</strong>, and add 3–5 lines
                    on why this role plus a link to your work (
                    {role.workHint ?? "portfolio, GitHub, writing samples or LinkedIn"}).
                  </li>
                  <li>
                    Shortlisted candidates get a short role task, then a chat with the unit lead.{" "}
                    <Link to="/roster" hash="process">
                      How we hire
                    </Link>
                  </li>
                </ol>
                <p className={`${PROSE} mt-4`}>
                  After you apply, follow{" "}
                  <a href={ROSTER_LINKEDIN} target="_blank" rel="noreferrer noopener" data-roster-linkedin={role.slug}>
                    BarnCops on LinkedIn
                  </a>
                  .
                </p>
              </>
            )}
          </div>

          {!isTalentPool ? (
            <div className="mt-10 rounded-lg border border-border p-6">
              <h2 className="font-display text-xl tracking-tight text-fg">{TALENT_POOL_SECTION_COPY.heading}</h2>
              <p className={`${PROSE} mt-4`}>{TALENT_POOL_SECTION_COPY.body}</p>
              <div className="mt-6">
                <Button asChild variant="secondary">
                  <a href={formTalentPool()} target="_blank" rel="noreferrer noopener" data-roster-talent-pool="">
                    Join the talent pool
                  </a>
                </Button>
              </div>
            </div>
          ) : null}

          {faqs.length ? (
            <div className="mt-10">
              <h2 className="font-display text-2xl tracking-tight text-fg">Frequently asked questions</h2>
              <div className="mt-4 divide-y divide-border border-y border-border">
                {faqs.map((f) => (
                  <div key={f.q} className="py-4">
                    <h3 className="font-display text-lg tracking-tight text-fg">{f.q}</h3>
                    <p className={`${PROSE} mt-2`}>{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <p className="mt-12 border-t border-border pt-8 text-sm">
            <Link
              to="/roster"
              className="inline-flex min-h-11 items-center gap-2 text-muted no-underline hover:text-fg"
            >
              <ArrowLeft className="size-4" />
              All roles on The Roster
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}