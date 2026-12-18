import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { skipLinks } from "@/content/site";
import { IntroGate } from "@/components/layout/IntroGate";
import { TransitionProvider } from "@/components/motion/TransitionProvider";
import { RouteBlink } from "@/components/motion/RouteBlink";
import { RouteLoader } from "@/components/layout/RouteLoader";
import { CulturalAdviceNotice } from "@/components/layout/CulturalAdviceNotice";
import { ClickBloom } from "@/components/motion/ClickBloom";
import { org } from "@/content/site";
import "./globals.css";

/**
 * Absolute base for every URL-shaped metadata field — the `opengraph-image`
 * and `twitter-image` files under each route resolve against it, and chat
 * apps ignore a relative og:image. Vercel sets VERCEL_PROJECT_PRODUCTION_URL
 * on every build; the fallback is the current share link (22 September 2026)
 * and the local dev port. Set NEXT_PUBLIC_SITE_URL once the custom domain lands.
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.NODE_ENV === "production"
      ? "https://yachatdac.vercel.app"
      : "http://localhost:3001");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${org.name} — ${org.legalName}`,
    template: `%s — ${org.name}`,
  },
  description: org.coreNarrative,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    /* lang="en-AU": the site is Australian and the copy is Australian English. */
    <html lang="en-AU">
      <head>
        {/* Block Berthold is served from Adobe Fonts (kit qqn2php) — that is
            its web licence. The self-hosted woff2 stays only as the fallback
            face in the stack; see public/fonts/README.md. */}
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://use.typekit.net/qqn2php.css" />
        {/* Preload only the faces above the fold. The audience this site is
            most for is often on the worst connection to it, so every extra
            face is a real cost — do not add more without checking. */}
        <link
          rel="preload"
          href="/fonts/BantayogSans-ExtraBold.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/WorkSans-Variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {/* 18 Dec 2026: Cloudflare Image Transformations (src/lib/image-loader.ts)
            sometimes answers a first-time resize with 524 when a page asks
            for many new widths at once — seen on the home, Our People and
            Wonder photographs, which then showed as broken images. This
            catches the failed <img> (error does not bubble, so capture) and
            falls back to the untouched master the Worker serves directly.
            Inline in <head> so it is listening before the first image loads,
            ahead of hydration. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var d=new WeakSet();addEventListener("error",function(e){var t=e.target;if(!t||t.tagName!=="IMG"||d.has(t))return;var m=(t.currentSrc||t.src||"").match(/\\/cdn-cgi\\/image\\/[^/]+(\\/.*)$/);if(!m)return;d.add(t);t.removeAttribute("srcset");t.removeAttribute("sizes");t.src=m[1];},true);})();`,
          }}
        />
      </head>
      <body className="flex min-h-svh flex-col">
        {/* The click answer, site-wide — grammar `the waterline, click cut`.
            Renders nothing; see ClickBloom for why the page answers a click
            rather than the cursor. */}
        <ClickBloom />
        {/* Spends the homepage's opening film once the reader is demonstrably
            inside the site — see IntroGate. Renders nothing. */}
        <IntroGate />
        {/* X7 route transitions, for EVERY route (August, 11 September 2026).
            This used to be mounted in the about, living-work and truth
            layouts only — so six of the nine pages
            never opened the route-entry gate, never reset scroll on a
            navigation, and fell through to the browser's own crossfade. The
            about layout's own comment always said this belonged at the root
            "when more pages promote"; they have. Renders nothing. */}
        <TransitionProvider />
        {/* X7: request the shared loading cover before following a link. */}
        <RouteBlink />
        {/* X7 / SYS-02, 11 September 2026: the named readiness cover for every
            public route, link navigation, refresh and hard refresh. */}
        <RouteLoader />
        {/* ⚠ FIRST FOCUSABLE ELEMENT ON EVERY ROUTE, and it has to stay
            first — `sr-only` until it is focused, then a real visible control.
            MOTION-SYSTEM.md requires a skip mechanism of any page that jacks
            scroll, and the site had none: measured on /about, a keyboard user
            tabbing from the top reached the four footer links and nothing else
            (13 September 2026). /about carries a second one past its deck; see
            `AboutSkip`. */}
        {/* `focus-visible:`, not `focus:` (August, 15 September 2026: the link
            appeared on its own after closing DevTools). Closing the inspector
            hands focus back to the document, and Chrome then lands it on the
            first focusable thing — this link — without a keystroke. `:focus`
            revealed it for that programmatic focus; `:focus-visible` shows it
            only when the reader arrives by keyboard, which is the only time a
            skip link is for anyone. Tab from the top still reveals it. */}
        <a
          href="#content"
          className="eyebrow sr-only rounded-xs bg-charcoal px-4 py-2 text-sm tracking-[0.08em] text-canvas focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-100"
        >
          {skipLinks.content}
        </a>
        <SiteHeader />
        <main id="content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        {/* GA9, 13 Nov 2026 — first-visit cultural advice, site-wide. */}
        <CulturalAdviceNotice />
      </body>
    </html>
  );
}
