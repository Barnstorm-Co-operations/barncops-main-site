import type { ReadBeforeBlock } from "@/lib/content/roster-applicant";

const PROSE = "text-sm leading-relaxed text-muted sm:text-base";

export function ReadBeforeApply({ block, talentPool = false }: { block: ReadBeforeBlock; talentPool?: boolean }) {
  const verb = talentPool ? "register" : "apply";
  return (
    <div className="mt-10 rounded-lg border border-border bg-muted/30 p-6">
      <h2 className="font-display text-2xl tracking-tight text-fg">{`Read this before you ${verb}`}</h2>
      <p className={`${PROSE} mt-4`}>{block.intro}</p>
      <p className={`${PROSE} mt-4`}>
        <strong className="text-fg">{block.requirement}</strong>
      </p>
      <p className={`${PROSE} mt-4 font-medium text-fg`}>You are a good fit if you:</p>
      <ul className={`${PROSE} mt-2 list-disc space-y-2 pl-5`}>
        {block.goodFit.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <p className={`${PROSE} mt-4 font-medium text-fg`}>{`Please do not ${verb} if you:`}</p>
      <ul className={`${PROSE} mt-2 list-disc space-y-2 pl-5`}>
        {block.doNotApply.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <p className={`${PROSE} mt-4`}>{block.footer}</p>
    </div>
  );
}

export function StatusBadge({ children, open = true }: { children: string; open?: boolean }) {
  if (!open) {
    return (
      <p
        className="mt-4 inline-block max-w-2xl rounded-md border border-accent/40 bg-accent/10 px-3 py-2 text-sm leading-relaxed text-fg"
        role="status"
      >
        {children}
      </p>
    );
  }
  return (
    <p className="mt-3 font-mono text-xs uppercase tracking-wide text-accent" role="status">
      {children}
    </p>
  );
}