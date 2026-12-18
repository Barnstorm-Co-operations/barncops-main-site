import { Fragment, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";

const INLINE = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Renders the copy's inline markdown: **bold** and [label](href). */
export function Rich({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    if (m[1] !== undefined) {
      out.push(
        <strong key={at} className="font-medium text-slate-100">
          <Rich text={m[1]} />
        </strong>,
      );
    } else {
      out.push(
        <CopyLink
          key={at}
          href={m[3]}
          className="text-slate-100 underline underline-offset-4 hover:text-white"
        >
          {m[2]}
        </CopyLink>,
      );
    }
    last = at + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return (
    <>
      {out.map((node, i) => (
        <Fragment key={i}>{node}</Fragment>
      ))}
    </>
  );
}

/** Plain text of a copy string, with the inline markdown stripped. */
export function plainText(text: string) {
  return text.replace(INLINE, (_, bold: string | undefined, label: string | undefined) => bold ?? label ?? "");
}

export function CopyLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  if (/^(https?:\/\/|mailto:|tel:)/.test(href)) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  if (href === "/contact") {
    return (
      <Link to="/contact" search={{ need: "advisory" }} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <Link to={href as "/"} className={className}>
      {children}
    </Link>
  );
}
