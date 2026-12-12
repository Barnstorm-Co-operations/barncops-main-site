import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type FocusEvent, type ReactNode } from "react";
import { LangToggle } from "@/components/layout/lang-toggle";
import { Mark } from "@/components/layout/mark";
import { RosterLink } from "@/components/layout/roster-dialog";
import { Button } from "@/components/ui/button";
import { ATLAS_NAV, COMPANY_NAV, SERVICES_NAV } from "@/lib/content/nav";
import { cn } from "@/lib/cn";
import { useT } from "@/lib/i18n";

const ITEM =
  "inline-flex shrink-0 items-center whitespace-nowrap text-sm text-slate-700 no-underline transition-colors duration-150 hover:text-slate-950";
const MENU_ITEM =
  "block px-4 py-2.5 text-sm text-slate-700 no-underline transition-colors duration-150 hover:bg-slate-200/60 hover:text-slate-950";
const DRAWER_LINK = "flex min-h-11 items-center text-lg text-fg no-underline";

export function SiteHeader({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const t = useT();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 isolate z-menu h-14 border-b border-slate-300/80 bg-slate-50/90 text-slate-900 shadow-[0_8px_30px_rgba(11,31,58,0.08)] backdrop-blur-md",
          compact && "h-12",
        )}
      >
        <div className="mx-auto flex h-full max-w-7xl flex-nowrap items-center justify-between gap-3 px-4 sm:px-6">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2 text-slate-950 no-underline"
            onClick={() => setOpen(false)}
          >
            <Mark tone="navy" className="h-8 w-10" />
            <span className="hidden whitespace-nowrap font-display text-sm tracking-tight text-slate-950 min-[1100px]:inline sm:text-base">
              Barnstorm Co-operations
            </span>
          </Link>

          <nav
            className="hidden flex-nowrap items-center gap-5 lg:flex xl:gap-6"
            aria-label="Primary"
          >
            <NavMenu id="services-menu" label="Services">
              {(close) =>
                SERVICES_NAV.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={close}
                      className={MENU_ITEM}
                      activeProps={{ className: "text-slate-950" }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))
              }
            </NavMenu>
            <Link
              to="/mandata"
              className={ITEM}
              activeProps={{ className: "text-slate-950" }}
            >
              {t("mandataNav")}
            </Link>
            <NavMenu id="atlas-menu" label={t("electionAtlas")}>
              {(close) =>
                ATLAS_NAV.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} onClick={close} className={MENU_ITEM}>
                      {item.label}
                    </a>
                  </li>
                ))
              }
            </NavMenu>
            <Link
              to="/insights"
              className={ITEM}
              activeProps={{ className: "text-slate-950" }}
            >
              {t("insights")}
            </Link>
            <RosterLink className={ITEM}>{t("roster")}</RosterLink>
            <NavMenu id="company-menu" label="Company">
              {(close) =>
                COMPANY_NAV.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={close}
                      className={MENU_ITEM}
                      activeProps={{ className: "text-slate-950" }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))
              }
            </NavMenu>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <LangToggle ink />
            <Button asChild size="sm">
              <Link to="/contact">{t("engage")}</Link>
            </Button>
          </div>

          <button
            type="button"
            className="relative z-menu flex size-11 shrink-0 items-center justify-center text-slate-950 lg:hidden"
            aria-label={open ? t("closeMenu") : t("openMenu")}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative size-5">
              <Menu
                className={cn(
                  "absolute inset-0 size-5 transition-[opacity,transform] duration-200",
                  open ? "scale-75 opacity-0" : "scale-100 opacity-100",
                )}
              />
              <X
                className={cn(
                  "absolute inset-0 size-5 transition-[opacity,transform] duration-200",
                  open ? "scale-100 opacity-100" : "scale-75 opacity-0",
                )}
              />
            </span>
          </button>
        </div>
      </header>

      <div
        id="mobile-nav"
        className={cn(
          "fixed inset-x-0 bottom-0 z-overlay bg-bg/95 transition-[opacity,transform] duration-200 lg:hidden",
          compact ? "top-12" : "top-14",
          open
            ? "translate-y-0 opacity-100"
            : "pointer-events-none invisible translate-y-1 opacity-0",
        )}
        aria-hidden={!open}
      >
        <nav
          className="mx-auto flex h-full max-w-7xl flex-col overflow-y-auto px-4 pb-8 pt-4 sm:px-6"
          aria-label="Mobile"
        >
          <div className="flex-1 space-y-2">
            <DrawerGroup title="Services" defaultOpen>
              {SERVICES_NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={DRAWER_LINK}
                >
                  {item.label}
                </Link>
              ))}
            </DrawerGroup>
            <Link to="/mandata" onClick={() => setOpen(false)} className={cn(DRAWER_LINK, "border-b border-border font-medium")}>
              {t("mandataNav")}
            </Link>
            <DrawerGroup title={t("electionAtlas")}>
              {ATLAS_NAV.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setOpen(false)} className={DRAWER_LINK}>
                  {item.label}
                </a>
              ))}
            </DrawerGroup>
            <Link to="/insights" onClick={() => setOpen(false)} className={cn(DRAWER_LINK, "border-b border-border font-medium")}>
              {t("insights")}
            </Link>
            <RosterLink
              onOpen={() => setOpen(false)}
              className={cn(DRAWER_LINK, "border-b border-border font-medium")}
            >
              {t("roster")}
            </RosterLink>
            <DrawerGroup title="Company">
              {COMPANY_NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={DRAWER_LINK}
                >
                  {item.label}
                </Link>
              ))}
            </DrawerGroup>
          </div>
          <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
            <LangToggle />
            <Button asChild>
              <Link to="/contact" onClick={() => setOpen(false)}>
                {t("engage")}
              </Link>
            </Button>
          </div>
        </nav>
      </div>
    </>
  );
}

function DrawerGroup({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details className="border-b border-border" open={defaultOpen || undefined}>
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between text-lg font-medium text-fg [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown className="size-4 shrink-0 opacity-70" aria-hidden />
      </summary>
      <div className="space-y-1 pb-3 pl-2">{children}</div>
    </details>
  );
}

/** Disclosure menu; the links stay in the SSR HTML (only hidden) so crawlers see them. */
function NavMenu({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: (close: () => void) => ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      root.current?.querySelector("button")?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const onBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
  };

  return (
    <div
      ref={root}
      className="relative"
      onBlur={onBlur}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap text-sm text-slate-700 transition-colors duration-150 hover:text-slate-950"
      >
        {label}
        <ChevronDown
          className={cn("size-3.5 transition-transform duration-150", open && "rotate-180")}
          aria-hidden
        />
      </button>
      <div id={id} className={cn("absolute left-0 top-full mt-3 min-w-[260px]", open ? "block" : "hidden")}>
        <ul className="border border-slate-300/80 bg-slate-50 py-2 shadow-[0_8px_30px_rgba(11,31,58,0.12)]">
          {children(() => setOpen(false))}
        </ul>
      </div>
    </div>
  );
}
