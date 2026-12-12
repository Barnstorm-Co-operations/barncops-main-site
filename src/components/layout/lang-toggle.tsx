import { cn } from "@/lib/cn";
import { useLocale, useT } from "@/lib/i18n";

export function LangToggle({ className, ink = false }: { className?: string; ink?: boolean }) {
  const locale = useLocale((s) => s.locale);
  const setLocale = useLocale((s) => s.setLocale);
  const t = useT();

  return (
    <div
      role="group"
      aria-label={t("lang")}
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full border border-slate-300/80 bg-slate-100/80 p-0.5 font-mono text-xs tracking-wide",
        ink ? "border-slate-300/80" : "border-border",
        className,
      )}
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        className={cn(
          "flex h-9 min-w-9 items-center justify-center rounded-full px-2.5 transition-colors duration-150",
          locale === "en"
            ? ink
              ? "bg-white text-slate-950 shadow-sm"
              : "bg-surface text-fg shadow-sm"
            : ink
              ? "text-slate-500 hover:text-slate-950"
              : "text-subtle hover:text-fg",
        )}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("hi")}
        aria-pressed={locale === "hi"}
        className={cn(
          "flex h-9 min-w-9 items-center justify-center rounded-full px-2.5 transition-colors duration-150",
          locale === "hi"
            ? ink
              ? "bg-white text-slate-950 shadow-sm"
              : "bg-surface text-fg shadow-sm"
            : ink
              ? "text-slate-500 hover:text-slate-950"
              : "text-subtle hover:text-fg",
        )}
      >
        HI
      </button>
    </div>
  );
}
