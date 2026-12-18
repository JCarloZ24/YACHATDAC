import { Suspense } from "react";
import type { Metadata } from "next";
import { FooterGround } from "@/components/layout/FooterGround";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { PageTransition } from "@/components/transitions/PageTransition";
import {
  DocumentsLedger,
  KnowledgeGapsV2,
  OnRequestHold,
  RecordGrowsV2,
  RecordHeroV2,
  presentSrc,
} from "./_components/Sections";
import { RecordGrid, RecordGridFromQuery, type ResolvedSlot } from "./_components/Grid";
import { recordCardMedia } from "@/content/record-media";
import { recordItems } from "@/content/the-record";
import "./_components/portal.css";

export const metadata: Metadata = {
  title: "The Record",
  description:
    "Stories, historical accounts, research and recordings from Turraburra.",
};

/**
 * Resources — "The Record". The hi-fi build (Figma 2463:8492, 04 · The Record
 * — HI-FI · Desktop), promoted straight onto the real route the way /truth
 * was on 2026-09-02.
 *
 * Route and nav label stay `Resources` per D1; the page titles itself "The
 * Record", which is what every v3 page calls it when it links here.
 *
 * Incoming links arrive with filters already set — `/the-record?type=story`
 * from the site nav, `/the-record?tag=lore` from Wonder. The query is read on
 * the client (RecordGridFromQuery) so this route stays static.
 *
 * The three ids other pages target are load-bearing and unchanged:
 * #research-and-discovery (the grid), #documents (Wonder's Downloads child)
 * and #do-you-hold-something (the record's own empty state, D25).
 *
 * F7 amendment, latest user direction 2026-09-08: the intro uses a Three.js
 * hand-shaped aperture. The catalogue stays in natural flow with native
 * entry links and immediate filters. See docs/motion/scenes.md.
 * The same day's follow-up adds SCR-09 wheel inertia using Living Work's
 * shared scroller (grammar: "being drawn in"). Mount it on this page so it
 * cleans up when leaving the catalogue, including navigation to an entry.
 */

/**
 * The card thumbnails, with every src checked against the filesystem here so
 * the client component never has to. See src/content/record-media.ts for what
 * is wired and what is honestly still a field.
 */
function resolveSlots(): Record<string, ResolvedSlot> {
  return Object.fromEntries(
    Object.entries(recordCardMedia).map(([slug, slot]) => [
      slug,
      {
        bucket: slot.bucket,
        expects: slot.expects,
        tone: slot.tone,
        src: presentSrc(slot.src),
      },
    ]),
  );
}

export default function ResourcesPage() {
  const media = resolveSlots();

  return (
    /* The blink, like every other route (11 September 2026). This page already
       had the `data-page-root` box the transition wants — it was simply never
       wrapped, so it was one of the two routes that cut rather than blinked.
       PageTransition renders the same box, carrying the same charcoal. */
    <PageTransition ground="#090e12">
      <SmoothScroll />
      <RecordHeroV2 />

      {/* Static since 18 Dec 2026 — see RecordGridFromQuery. The fallback is
          the unfiltered grid, so the prerendered HTML carries every card. */}
      <Suspense fallback={<RecordGrid items={recordItems} media={media} />}>
        <RecordGridFromQuery items={recordItems} media={media} />
      </Suspense>

      <KnowledgeGapsV2 />
      <DocumentsLedger />
      <OnRequestHold />
      <RecordGrowsV2 />

      {/* §06 now ends on its own charcoal ground: the off-white wave that used
          to close it was removed on 11 September 2026 (see Sections.tsx), and
          this has to follow it. Left at canvas, the footer would paint a cream
          band above its burnt crest against a section that is no longer cream —
          which is the pale gap the wave was removed to be rid of, moved down a
          section rather than gone. */}
      <FooterGround color="var(--color-charcoal)" />
    </PageTransition>
  );
}
