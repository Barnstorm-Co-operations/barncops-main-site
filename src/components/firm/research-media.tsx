import { Link } from "@tanstack/react-router";
import { ABOUT_MEDIA_ROWS, RESEARCH_MEDIA } from "@/lib/content/research-media";
import { useCopy } from "@/lib/i18n";

export function ResearchMedia({ variant = "home" }: { variant?: "home" | "about" }) {
  const copy = useCopy(RESEARCH_MEDIA);
  const media =
    variant === "about" ? copy.media.filter((row) => ABOUT_MEDIA_ROWS.includes(row.id)) : copy.media;
  return (
    <section className="border-b border-border" aria-labelledby={`research-media-${variant}`}>
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 md:px-12 md:py-24">
        <p className="eyebrow">{copy.kicker}</p>
        <h2 id={`research-media-${variant}`} className="type-section mt-3 max-w-3xl text-slate-100">
          {copy.title}
        </h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {copy.research.map((card) => (
            <article
              key={card.id}
              className="flex flex-col rounded-xl border border-white/10 bg-white/5 p-6"
            >
              <h3 className="font-display text-xl tracking-tight text-slate-100">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{card.body}</p>
              <ul className="mt-auto flex flex-wrap gap-x-5 pt-4">
                {card.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener"
                      className="inline-flex min-h-11 items-center text-sm text-cyan-300 underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <h3 className="mt-14 font-display text-2xl tracking-tight text-slate-100">{copy.mediaTitle}</h3>
        <ol className="mt-4 divide-y divide-white/10 border-y border-white/10">
          {media.map((row) => (
            <li key={row.id}>
              <a
                href={row.href}
                target="_blank"
                rel="noopener"
                className="flex min-h-11 flex-col gap-1 py-3 text-sm no-underline sm:flex-row sm:items-baseline sm:gap-4"
              >
                <time className="shrink-0 font-mono text-xs text-slate-400 sm:w-40">{row.date}</time>
                <span className="text-slate-200 hover:text-white">{row.text}</span>
              </a>
            </li>
          ))}
        </ol>
        <p className="mt-6">
          <Link
            to="/media"
            className="inline-flex min-h-11 items-center text-sm text-slate-100 underline-offset-4 hover:underline"
          >
            {copy.seeAll}
          </Link>
        </p>
      </div>
    </section>
  );
}
