import { createRootRoute, HeadContent, Outlet, Scripts, useRouterState } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { SiteShell } from "@/components/layout/site-shell";
import { AnalyticsListener } from "@/components/analytics-listener";
import { GA_BOOTSTRAP } from "@/lib/analytics";
import appCss from "../styles.css?url";

const APP_NAME = "Barnstorm";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Barnstorm Co-operations | Political Consulting" },
      { name: "theme-color", content: "#0a192f" },
      {
        name: "description",
        content:
          "Political consulting firm in India since 2019. Election campaign management, booth intelligence, and Mandata.ai.",
      },
    ],
    links: [
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg", sizes: "any" },
      { rel: "icon", type: "image/png", sizes: "96x96", href: "/favicon-96.png" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/icons/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/icons/icon-180.png" },
    ],
    scripts: [{ children: GA_BOOTSTRAP }],
  }),
  component: RootDocument,
});

function RootDocument() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const lang = pathname === "/hi" || pathname.startsWith("/hi/") ? "hi" : "en";
  return (
    <html lang={lang} suppressHydrationWarning className="antialiased">
      <head>
        <HeadContent />
      </head>
      <body className="bg-bg text-fg">
        <PreviewHostBridge />
        <AnalyticsListener />
        <AuthProvider>
          <SiteShell>
            <Outlet />
          </SiteShell>
        </AuthProvider>
        <script type="module" src="/alpine-boot.js" />
        <Scripts />
      </body>
    </html>
  );
}
