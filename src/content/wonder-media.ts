import { MEDIA_ORIGIN } from "@/content/media-origin";
/**
 * Wonder — the hi-fi frame's photography, slot by slot
 * (`01 · Wonder · HI-FI · Desktop`, Figma 2033:4367).
 *
 * Same contract as src/content/truth-media.ts: the bucket (and with it the
 * motion grade) travels with the asset, and a slot whose file is not on disk
 * renders an honest tonal field, never a faked photograph.
 *
 * The Wonder batch landed 8 Sep 2026 (Downloads/Wonder Assets, eight
 * stills + the 1-minute "supers" edit). Each still was resized to the
 * library's 2000-wide webp and written under public/media/library/wonder/.
 * Slots still naming a file that is not on disk render their tonal field.
 *
 * Still to come from the batch:
 *   · the hero is the batch's 1-minute edit, transcoded 8 Sep 2026 from the
 *     ProRes master (see `wonderHeroVideo`); its frame 0 is the hero still
 *   · stages 2–6 and the story plates for foods/spring
 *   · the "Stories" placeholder supplied is the same frame as Highlights 1
 */

import type { MediaSlot } from "@/content/lofi/media";

const WONDER = "/media/library/wonder";
const LIB = "/media/library";

/**
 * The hero — the red dirt road running out under a big sky. Frame 0 of the
 * edit below, so the still, the poster and the film all open on one image.
 */
export const wonderHeroSlot: MediaSlot = {
  id: "wonder-hero",
  bucket: "country",
  expects: "Red dirt road running north under a big sky — the hi-fi hero frame",
  src: `${WONDER}/wonder-hero.webp`,
  tone: "roasted",
};

/**
 * The hero film — "1MIN EDIT NO SUPERS" (Downloads, 8 Sep 2026), 60s, 4K
 * ProRes master (2.3 GB), VP9 + Opus in six WebM encodes so the page can match
 * the SHAPE of the box as well as the connection (HeroVideo picks one before
 * the first byte loads — see its `pickTier`):
 *
 *   small          960 × 540    3.74 MB  16:9  landscape boxes, saver link
 *   medium        1440 × 810   10.57 MB  16:9  laptops, landscape tablets
 *   large         1920 × 1080  14.88 MB  16:9  wide screens on a fast link
 *   portraitSmall  648 × 1152   3.53 MB   9:16  any portrait box, saver link
 *   portrait       810 × 1440   5.24 MB   9:16  phones — no upscale at DPR 2
 *   portraitWide  1152 × 1536   6.97 MB   3:4   portrait tablets
 *
 * THE PORTRAIT CUTS LANDED 11 SEPTEMBER 2026 and closed the flag that stood
 * here. The editor reframed the same edit — same 1501 frames, same 60.04s,
 * byte-identical audio — to 9:16 (1080 × 1920) and 3:4 (1536 × 2048) against
 * the brief in brand/video/README.md. What was asked for and what arrived:
 * ProRes was asked for, high-bitrate H.264 at 22 Mb/s arrived, so the served
 * files carry one more lossy generation of PICTURE than the landscape tiers
 * do; at that bitrate it is not visible at our widths and it was not worth
 * holding the fix for. Audio is unaffected — it still comes from the master's
 * PCM. Checked frame by frame at 0:00, 0:02, 0:20, 0:45 and 0:58: no supers,
 * no letterbox, and the two framings the brief called out by name are right —
 * Suzanne's head is whole at 0:20 and the guests are not sliced at 0:45.
 *
 * TWO ASPECTS, BECAUSE NO ONE SHAPE FITS. `object-cover` always crops
 * something. On a 390 × 844 phone 9:16 keeps 82% of its width where 3:4 keeps
 * 62%; on an 820 × 1180 iPad Air 3:4 keeps 93% of its width where 9:16 keeps
 * 81% of its height. `pickTier` chooses on that geometry, so neither the
 * content module nor the component holds a device list.
 *
 * Audio: every encode is normalised to −23 LUFS. A replacement MUST be too —
 * the delivered mix was −17 LUFS and clipped once transcoded.
 *
 * ⚠ WEBM ONLY — 11 September 2026, user direction, REVERSING the "MP4 only"
 * rule that stood here. That rule was right about one thing and wrong about
 * the other: H.264 does play everywhere, but the reasoning was that a VP9 set
 * would be carried ON TOP of the MP4s and double the repo's video weight. It
 * replaces them instead, so the weight goes the other way — 72.7 MB of MP4
 * became 44.9 MB of WebM, a 38% cut across all six tiers, and every tier is
 * the same pixels and the same 1501 frames.
 *
 * Re-encoded from the three MASTERS, not from the served MP4s, so the picture
 * carries no extra lossy generation. Two-pass VP9 at ~60% of each tier's old
 * H.264 bitrate — VP9 buys the difference back. Audio had to become Opus
 * (WebM cannot carry AAC) and was re-derived from each master's own audio at
 * 64 kbps; measured on the output at −22.99 LUFS, true peak −6.2 dBFS.
 *
 * WHAT WE GAVE UP is the universal fallback. Nothing here is a `<source>` set:
 * HeroVideo assigns `video.src` directly, so there is no automatic fallback
 * and a browser without VP9 gets no film at all — it gets the poster, which is
 * the hero frame, so the page is not broken, only still. That is safe as of
 * launch: iOS Safari has played WebM/VP9 since iOS 15 (September 2021) and
 * macOS Safari since 14.1. The live cost is decode, not compatibility —
 * hardware VP9 starts at the A14 (iPhone 12), so an iPhone 11 or older
 * software-decodes 60 seconds of full-bleed film and pays for it in battery.
 * If that becomes a real complaint, the answer is ONE small MP4 behind a
 * `canPlayType` check, not undoing this.
 *
 * It replaced the "WITH SUPERS" cut on 8 September: no burned-in titles, so
 * nothing sits under the H1 and `supersEnd` is 0. Content not yet reviewed for
 * cultural sensitivity by Suzanne or Marc — R-flag until it is.
 */
export const wonderHeroVideo = {
  tiers: {
    small: `${MEDIA_ORIGIN}/media/wonder/wonder-hero-960.webm`,
    medium: `${MEDIA_ORIGIN}/media/wonder/wonder-hero-1440.webm`,
    large: `${MEDIA_ORIGIN}/media/wonder/wonder-hero-1920.webm`,
    portraitSmall: `${MEDIA_ORIGIN}/media/wonder/wonder-hero-portrait-1152.webm`,
    portrait: `${MEDIA_ORIGIN}/media/wonder/wonder-hero-portrait-1440.webm`,
    portraitWide: `${MEDIA_ORIGIN}/media/wonder/wonder-hero-wide-1536.webm`,
  },
  supersEnd: 0,
  label:
    "Guesting on Turraburra — Suzanne Thompson walking a family through the engraved wall, the plants and the camp",
};

/** HIGHLIGHTS — three 500px cards, in `wonderHighlights` order. */
export const wonderHighlightMedia: MediaSlot[] = [
  {
    id: "highlight-wall",
    bucket: "cultural-site",
    expects: "A hand reading the engraved wall",
    src: `${WONDER}/wonder-highlight-wall.webp`,
    tone: "roasted",
  },
  {
    id: "highlight-foods",
    bucket: "work",
    expects: "A hand among seedlings in the nursery tray",
    src: `${WONDER}/wonder-highlight-foods.webp`,
    tone: "evergreen",
  },
  {
    id: "highlight-dark",
    bucket: "country",
    // Replaced 10 September 2026, user direction: the supplied 802 × 691
    // placeholder gave way to a photograph off Country. 2000 × 1333, derived
    // from the master at brand/photography/wonder/003A5805.JPG.
    expects: "Last light behind the treeline, the sun breaking through a gum",
    src: `${WONDER}/wonder-afterdark.webp`,
    tone: "midnight",
  },
];

/** TURRABURRA — the escarpment across open country, full-bleed.
 * F7, user direction 9 September 2026: full motion for this landscape;
 * sticky viewport, shallow scroll approach and pointer tilt/drift. Supersedes
 * Wonder's former page-wide frame-only treatment for this slot alone.
 */
export const turraburraSlot: MediaSlot = {
  id: "wonder-turraburra",
  bucket: "country",
  expects: "The escarpment's red rock and grass at golden hour, woodland below",
  src: `${WONDER}/wonder-turraburra.webp`,
  tone: "burnt",
};

/**
 * WHAT A STAY LOOKS LIKE — one frame per stage, keyed by stage title. The
 * frame shows only the open stage's photograph; every stage gets one so any
 * of them can be the open one.
 */
export const stayStageMedia: Record<string, MediaSlot> = {
  /**
   * Replaced 10 September 2026, user supplied, with the revised "Arriving"
   * copy: the stage is now the drive in, so the frame is the drive in.
   * Origin: user upload, 10 September 2026, already WebP at the library's
   * 2000 wide, written through unmodified rather than re-encoded, so no
   * second lossy pass. Credit: photographer not supplied. Permission:
   * supplied for Wonder; review remains at presentation under F8. Bucket is
   * `country` — landscape, not a cultural site, nobody identifiable in it.
   *
   * `-drive` rather than reusing the old name: next/image caches its
   * derivatives by URL, so overwriting a path in place keeps serving the old
   * picture until the cache is cleared. A new filename is the fix that works
   * in dev, on Vercel and in any CDN in front of it. The 8 Sep
   * overhang-at-sunset frame it replaces was deleted in the same pass.
   */
  Arriving: {
    id: "stay-arriving",
    bucket: "country",
    expects:
      "Aerial: a single vehicle on the two-wheel track, woodland running to the horizon",
    src: `${WONDER}/wonder-arriving-drive.webp`,
    tone: "evergreen",
  },
  /**
   * Set 10 September 2026 with the revised "The first night" copy, which is
   * now the quiet end of the day rather than the fire.
   *
   * It shares `wonder-afterdark.webp` with the "After dark" highlight card:
   * the frame supplied for this stop is the same photograph that card already
   * carries, so this points at the one file rather than adding a second
   * encode of it. ⚠ That does mean the Wonder page shows one picture twice.
   * Raised with August 10 Sep 2026; supply a different dusk frame for either
   * slot and only this `src` needs to change.
   */
  "The first night": {
    id: "stay-first-night",
    bucket: "country",
    expects: "Trees in silhouette against the last of the light, dusk",
    src: `${WONDER}/wonder-afterdark.webp`,
    tone: "midnight",
  },
  /**
   * Key follows the stop's title, retitled 10 September 2026 (see
   * `stayStages`). The photograph stays at `${LIB}/escarpment-approach.webp`
   * and is deliberately NOT copied into the wonder folder: it is a batch-1
   * library asset registered in kit.ts and used by Home and the effects lab
   * as well, so a copy under `wonder/` would be the fourth reference to one
   * picture and a duplicate of exactly the kind cleaned up in this pass.
   */
  "Walking out to Marra Wonga": {
    id: "stay-wall",
    bucket: "cultural-site",
    expects: "Walking through woodland toward the escarpment",
    src: `${LIB}/escarpment-approach.webp`,
    tone: "evergreen",
  },
  /**
   * Landed 10 September 2026 with the revised "Older than the wall" copy.
   * Origin: user upload, 10 September 2026, WebP at the library's 2000 wide.
   * Credit: photographer not supplied. Permission: supplied for Wonder;
   * review remains at presentation under F8.
   *
   * Graded 10 September 2026 on August's direction to match the rest of the
   * Wonder set, which the ungraded frame sat flat and pale against. Measured
   * against the other nine, not eyeballed: brightness ×0.93, contrast ×1.10,
   * saturation ×1.45, no channel shift. That moves it from mean luminance
   * 100 / saturation 0.28 to 92 / 0.42, inside the set's band. Re-encoded
   * once at quality 86; re-run those three numbers on a fresh original if the
   * photograph is ever resupplied.
   *
   * Bucket stays `cultural-site`, so the grade stays `frame`. The subject is
   * palaeontological rather than cultural, which would argue for `country` —
   * but a host and four guests are identifiable in it and the ground is a
   * place people are taken to. The tiebreaker in lofi/media.ts sends anything
   * genuinely ambiguous to the more restrictive bucket.
   */
  "Older than the wall": {
    id: "stay-older",
    bucket: "cultural-site",
    expects: "A host showing guests the water-filled hollows in the rock",
    src: `${WONDER}/wonder-footprints.webp`,
    tone: "roasted",
  },
  /**
   * Key follows the stop's title, retitled 10 September 2026 (see
   * `stayStages`). Photograph landed the same day, user supplied, replacing
   * the never-delivered `wonder-food.webp`; the filename follows what is
   * visibly in frame. Origin: user upload, 10 September 2026, 2000 × 1333
   * JPEG (the client had resized it from a 6720 × 4480 original), encoded
   * once to WebP at quality 86. Credit: photographer not supplied.
   * Permission: supplied for Wonder; review remains at presentation under F8.
   *
   * Bucket `work`: three people collecting seed into a tub, no cultural
   * material in frame.
   *
   * Graded to sit with the set, same method as the other two frames added
   * today: brightness ×0.93, contrast ×1.08, saturation ×1.25, from
   * luminance 105 / saturation 0.34 to 96 / 0.44 — inside the set's band and
   * deliberately just under `wonder-turraburra.webp`, its top.
   *
   * ⚠ The frame is seed collecting, which is restoration work; the stop it
   * sits under is about food on Country. Close, not the same thing. Raised
   * with August 10 Sep 2026 — it may belong under "Hands in the work".
   */
  "Finding food On-Country": {
    id: "stay-food",
    bucket: "work",
    expects: "Collecting seed into a tub, three people working through scrub",
    src: `${WONDER}/wonder-seed-collecting.webp`,
    tone: "eucalyptus",
  },
  /**
   * Landed 10 September 2026, user supplied, replacing the never-delivered
   * `wonder-spring.webp`. The frame is fire-stick farming watched from the
   * ridge above it, which is what the revised stop is about, so the filename
   * follows what is visibly in frame rather than the old slot's name.
   * Origin: user upload, 10 September 2026, WebP, 2000 × 1500. Credit:
   * photographer not supplied. Permission: supplied for Wonder; review
   * remains at presentation under F8.
   *
   * Bucket `work`: two people watching ground they have burnt, no cultural
   * material in frame — documentary photography of a job, and the tiebreaker
   * in lofi/media.ts puts the ranger burning grass away from a shelter here.
   *
   * Graded to sit with the set, same method as the stop-4 frame: brightness
   * ×0.88, contrast ×1.10, saturation ×1.30, from luminance 115 /
   * saturation 0.24 to 100 / 0.35. Deliberately short of the set's 0.42 —
   * the scene is smoke and overcast, and pushing it further would invent
   * colour the day did not have. `charcoal` replaces `evergreen` as the
   * tonal field: burnt ground and grey sky, not green.
   */
  "Hands in the work": {
    id: "stay-work",
    bucket: "work",
    expects: "Watching the burn from the ridge above it, smoke over the range",
    src: `${WONDER}/wonder-fire-ridge.webp`,
    tone: "charcoal",
  },
};

/**
 * WHERE YOU SLEEP — two 400px cards. Both landed 9 Sep 2026.
 * Origin: Downloads/Wonder-WhereYouSleep1.jfif (900 × 599, 113,892 bytes)
 * and Wonder-WhereYouSleep2.jfif (1000 × 666, 159,296 bytes), user supplied.
 * Credit: photographer not supplied. Permission: supplied for Wonder;
 * review remains at presentation under F8.
 *
 * 9 Sep 2026, user requested better viewing and quality. The JPEGs are
 * byte-for-byte copies of those originals, replacing lossy WebP
 * inputs. Next Image makes responsive AVIF/WebP derivatives at quality 85;
 * no intermediate lossy encode, retouching or upscaling. Their original
 * exposure is shown without a dark overlay, and frame-grade motion keeps
 * both photographs still. The largest cards are 616 CSS px wide, so these
 * sources cannot fully resolve a 2× display; full-size exports would be
 * needed for additional photographic detail.
 */
/**
 * WHERE YOU STAY — the carousel, ten frames (10 September 2026, August's
 * direction: "make it a carousel, let's show other guests, mix the images").
 *
 * ORDER IS THE MIX, and it is deliberate rather than the order they arrived
 * in: camp, then people, then camp again, so a reader swiping never gets two
 * empty landscapes or two group shots in a row, and guests appear early
 * enough to be the point rather than a footnote. Eight frames landed with
 * this revision; the two that were already here (`sleep-tent`, `sleep-dusk`)
 * keep their ids and are shuffled into the run.
 *
 * The eight new ones: user upload, 10 September 2026, all at the library's
 * 2000 wide. Credit: photographer not supplied. Permission: supplied for
 * Wonder; review remains at presentation under F8. Every one was graded
 * toward the Wonder set's measured band on August's note that "some image
 * lighting/colouring need to be improved" — gentle contrast, then a solved
 * brightness and saturation per frame; the per-frame numbers are on each
 * slot. Nothing was pushed past what the light in it can carry.
 *
 * PEOPLE ARE IDENTIFIABLE in six of the ten. The image plane is held for the
 * whole rail (`data-motion="frame"` in Sections), as it was for the two
 * cards this replaces, whatever each slot's bucket.
 */
export const whereYouStayMedia: MediaSlot[] = [
  {
    // Gamma 0.74, then c×1.04 s×1.18 — 85/0.29 → 103/0.28. A linear lift
    // met the set's mean and still left the ground under the trees a black
    // mass in the 400px crop; the gamma opens it. Cool by nature: it is a
    // backlit dawn, and warming it would be inventing a different morning.
    //
    // Re-graded 11 Sep 2026 (August: "some images need better
    // lighting/colouring"). The pass above lifted it into HAZE — as the
    // first card of the rail it opened the row on a flat blue-grey wash with
    // no black in it at all. Per-channel black points 6/9/15 (the blue is
    // clipped hardest because the haze is blue), c×1.07 s×1.16, b×0.98 and
    // an unsharp — luma sd 72 → 82. The black point is set per channel
    // rather than by saturation so the sun flare survives; a stronger clip
    // tried first turned the sky teal and the ground to mud.
    id: "stay-dawn-camp",
    bucket: "country",
    expects: "Camp among the trees at first light, sun coming through",
    src: `${WONDER}/wonder-stay-dawn-camp.webp`,
    tone: "midnight",
  },
  {
    // Gamma 0.72 rather than a linear lift, then c×1.06 s×1.28 — 57/0.26
    // → 80/0.28. The frame is shadow-heavy under the shelter; a brightness
    // push flattened the highlights, opening the shadows did not.
    //
    // Re-graded and sharpened 11 Sep 2026 (August: "2nd image on carousel is
    // blurry"). Gamma 0.84, b×0.94 r×1.06 off the blue cast, c×1.10 s×1.30,
    // then an unsharp at r1.6/110%. Luma 80 → 93, sd 50 → 57.
    //
    // ⚠ THE SOFTNESS IS IN THE SOURCE AND SHARPENING ONLY RECOVERS SOME OF
    // IT. At 1:1 this file is a small frame that was already scaled up to
    // 2000px before it reached this tree — the compression blocks are
    // visible and there is no fine detail under them, which is why it
    // measured the softest of the ten (edge sd 42 against 63–85 for the
    // rest) while being the same pixel dimensions. The unsharp restores the
    // local contrast the upscale lost; it cannot put detail back. NOT
    // AI-upscaled. A re-export from the original frame is the real fix.
    id: "stay-table",
    bucket: "country",
    expects: "Breakfast around the long table under the camp shelter",
    src: `${WONDER}/wonder-stay-table.webp`,
    tone: "evergreen",
  },
  {
    // b×0.78 c×1.08 s×1.47 — 125/0.24 → 97/0.35.
    id: "stay-tents-clearing",
    bucket: "country",
    expects: "Five tents pitched through open woodland",
    src: `${WONDER}/wonder-stay-tents-clearing.webp`,
    tone: "eucalyptus",
  },
  {
    // b×1.25 c×1.08 s×1.29 — 73/0.28 → 89/0.37.
    id: "stay-buggy",
    bucket: "country",
    expects: "Guests in the buggy beside the deck, heading out",
    src: `${WONDER}/wonder-stay-buggy.webp`,
    tone: "roasted",
  },
  {
    // Gamma 0.80 c×1.06 s×1.25 + unsharp — 65/0.24 → 78/0.30 (11 Sep 2026).
    // It was the last ungraded frame of the run and read as a different day
    // from the nine around it: a hard backlight with the tent and the person
    // in front of it dropping to near-black in the 400px crop. The gamma
    // opens that side without touching the blown woodland behind it.
    //
    // WEBP AND RENAMED in the same pass. It was the only .jpg left in the
    // row along with `stay-dusk-fire`, and the `sleep-` slug is the old
    // section name — see `whereYouStay` in wonder.ts, retitled 10 Sep.
    //
    // ⚠ 900px WIDE, the smallest in the set — a card is ~660 CSS px at 1440,
    // so this is the one frame with no retina headroom. Not upscaled: the
    // master is not in this tree (brand/photography/wonder holds one file),
    // and inventing pixels is not a fix. Flagged for a re-export from the
    // original rather than worked around here.
    id: "sleep-tent",
    bucket: "work",
    expects: "Pegging out a tent at camp, mallet in hand, in open woodland",
    src: `${WONDER}/wonder-stay-pitching.webp`,
    tone: "roasted",
  },
  {
    // b×0.82 c×1.08 s×1.43 — 120/0.23 → 97/0.33.
    id: "stay-fire-circle",
    bucket: "country",
    expects: "The circle of chairs around the fire between the tents",
    src: `${WONDER}/wonder-stay-fire-circle.webp`,
    tone: "burnt",
  },
  {
    // b×0.98 c×1.08 s×1.33 — 97/0.26 → 94/0.35.
    id: "stay-tents-morning",
    bucket: "country",
    expects: "Tents in the trees with the morning sun through them",
    src: `${WONDER}/wonder-stay-tents-morning.webp`,
    tone: "eucalyptus",
  },
  {
    // b×0.81 c×1.08 s×1.75 — 121/0.15 → 97/0.26. The saturation stops
    // short of the set: it is a galvanised-iron kitchen under a grey roof,
    // and the colour simply is not in the frame to recover.
    id: "stay-kitchen",
    bucket: "work",
    expects: "Cooking breakfast in the camp kitchen under the shelter",
    src: `${WONDER}/wonder-stay-kitchen.webp`,
    tone: "charcoal",
  },
  {
    // Gamma 0.90 c×1.08 s×1.22 + unsharp, warmed b×0.98 — 75/0.29 → 81/0.35
    // (11 Sep 2026). A light hand on purpose: the fire is the subject and
    // the light really is going, so this is graded to sit in the run rather
    // than to become a brighter evening than it was. Webp and renamed off
    // the retired `sleep-` slug with `stay-pitching`, above.
    //
    // ⚠ 1000px wide — see the headroom note on `sleep-tent`.
    id: "sleep-dusk",
    bucket: "country",
    expects:
      "Camp at dusk — three tents, a group around the fire as the light goes",
    src: `${WONDER}/wonder-stay-dusk-fire.webp`,
    tone: "midnight",
  },
  {
    // b×0.78 c×1.08 s×1.15 — 145/0.26 → 111/0.33. Left brighter than
    // the rest on purpose: it is a pastel dusk sky and the set's band would
    // have turned it muddy. Last in the run, which is where it earns it.
    id: "stay-lake",
    bucket: "country",
    expects: "The Yumba lake at dusk, pink cloud reflected in still water",
    src: `${WONDER}/wonder-stay-lake.webp`,
    tone: "burnt",
  },
];

/** WHAT IT IS LIKE OUT HERE — full-bleed, copy on the right.
 * F7, user direction 9 September 2026: full motion, sharing Turraburra's
 * sticky landscape, 80vh reading hold, scroll approach and mouse tilt/drift.
 */
/**
 * Replaced 10 September 2026, user supplied with the revised copy. Origin:
 * user upload, WebP at the library's 2000 wide. Credit: photographer not
 * supplied. Permission: supplied for Wonder; review remains at presentation
 * under F8. Graded to the set: contrast ×1.10, brightness ×0.92,
 * saturation ×1.28 — 107/0.34 → 97/0.46.
 *
 * A NEW FILENAME, not an overwrite of `wonder-outhere.webp`: next/image keys
 * its derivatives by URL, so replacing a path in place keeps serving the old
 * frame until every cache expires. Same reason as `wonder-arriving-drive`.
 *
 * ⚠ PEOPLE ARE NOW IN THIS FRAME — a family, a child and their host on the
 * ridge — and this slot is `country`, so it grades `full`: the shared
 * landscape scene scrubs and tilts the image plane under the copy (F7, 9 Sep
 * 2026). That was decided for an empty sunset. It is still permitted, but if
 * the plane should hold now that there are guests in it, the change is
 * `bucket: "cultural-site"` here and nothing else — MediaTile enforces the
 * grade. Raised with August 10 Sep 2026.
 */
/**
 * OUT HERE — the stepped read's five grounds, 14 September 2026 (user direction).
 *
 * §09 now turns its five conditions over one at a time, and the photograph
 * behind them hands over with each step (grammar: "time handing over" ·
 * `dissolve`, the one media effect that is correct on held material — it never
 * deforms a plane, it hands one whole frame to another).
 *
 * EACH FRAME ANSWERS ITS OWN SENTENCE. That was the brief: not five nice
 * pictures, five pictures that say what the words say.
 *
 * ORIGINS, because the binaries are not in git (CLAUDE.md) — masters live in
 * `brand/photography/`, described frame by frame in `brand/PHOTO-INDEX.md`:
 *
 *   red-road-aerial      ← batch 2 `March22-0267`  (new derivative, 14 Sep 2026)
 *   afterdark            ← supplied `003A5805`, August, 10 Sep 2026
 *   wattle-bloom-gully   ← batch 2 `March22-0241`  (new derivative, 14 Sep 2026)
 *   walking-seed-grass   ← batch 2 `March22-2488`  (new derivative, 14 Sep 2026)
 *   about-road           ← batch 2 `March22-0261`, already published on About
 *
 * ⚠ TWO OF THE FIVE ARE REUSES, and deliberately. The library has no free
 * frame for either sentence and forcing one would have put a guided-walk
 * photograph behind a sentence about temperature. `wonder-afterdark` is the
 * ONLY dusk frame on the project outside batch 3, and batch 3 is fire — which
 * the photo index reserves for copy about caring for Country, never weather or
 * atmosphere. `about-road` is a long track with one vehicle on it, which is
 * exactly what "distances are long" looks like. Audited 14 Sep 2026 by
 * perceptual match of all 133 masters against all 126 published derivatives;
 * batch 1 has two unpublished frames left and both are portraits.
 *
 * ⚠ CHILDREN APPEAR in `wattle-bloom-gully` (two, overhead, specks) and in
 * `walking-seed-grass` (two, backs to camera, one nearly hidden by the grass).
 * `PHOTO-INDEX.md` clears both as "present but unidentifiable", and the
 * dissolve never moves the image plane so no face is ever animated — but the
 * index assessed them at card size and these run full-bleed. Raised with Steve
 * and August alongside the step labels rather than settled here.
 *
 * All five are `country`, so all five grade `full`. Nothing here is a cultural
 * site, no rock art is in any frame, and no ceremony is in progress.
 */
export const outHereGrounds: readonly MediaSlot[] = [
  {
    id: "wonder-out-here-ground",
    bucket: "country",
    expects: "Aerial straight down on a vivid red-earth road, one vehicle, green scrub below",
    src: `${WONDER}/wonder-red-road-aerial.webp`,
    tone: "burnt",
    // The vehicle sits a third of the way in from the left, on the road's
    // centre line. A centred cover crop at phone width lost it (August,
    // 17 September 2026: "the car is not visible in frame"); this keeps it
    // beside the display word rather than under it: at 375 the crop is
    // height-fitted, so only the horizontal aim moves the vehicle, and 15%
    // lands it to the right of "Ground" with the copy clear of it. Desktop
    // is barely affected — the plate is width-fitted there.
    focus: "15% 52%",
  },
  {
    id: "wonder-out-here-weather",
    bucket: "country",
    expects: "Last light behind the treeline, the sun breaking through a gum",
    src: `${WONDER}/wonder-afterdark.webp`,
    tone: "midnight",
  },
  {
    id: "wonder-out-here-season",
    bucket: "country",
    expects: "Wattle in full yellow bloom over a gully, a faint bush track through it",
    src: `${WONDER}/wonder-wattle-bloom-gully.webp`,
    tone: "eucalyptus",
  },
  {
    id: "wonder-out-here-signal",
    bucket: "country",
    expects: "Walking away through waist-high seeding grass under a big cloudy sky",
    src: `${WONDER}/wonder-walking-seed-grass.webp`,
    tone: "roasted",
  },
  {
    id: "wonder-out-here-distance",
    bucket: "country",
    expects: "Aerial down a long two-wheel track through low bushland, one vehicle at the end",
    src: `${LIB}/about/about-road.webp`,
    tone: "evergreen",
  },
];

export const whatItIsLikeSlot: MediaSlot = {
  id: "wonder-out-here",
  bucket: "country",
  expects: "A family and their host on the ridge, woodland to the horizon",
  src: `${WONDER}/wonder-outhere-lookout.webp`,
  tone: "evergreen",
};

/**
 * YOUR HOSTS — one 400px card.
 *
 * KEPT AS SHOT, and a replacement is being asked for (August, 11 September
 * 2026: "let's keep this one, but we will tell the client to send us a team
 * photo similar to this"). So this is the frame the section ships with and
 * not a placeholder — nothing here waits on the request, and if the client's
 * photo arrives it lands as a NEW filename rather than an overwrite, for the
 * next/image cache reason recorded on `whatItIsLikeSlot`.
 *
 * ⚠ `hostsPeople` BELOW IS POSITIONAL and belongs to THIS frame: three sets
 * of percentage coordinates over three people standing where they stand. A
 * replacement photograph invalidates it outright — the names would land on
 * whoever happens to be at those percentages. Re-make it against the new
 * frame or drop it; do not carry the numbers across.
 */
export const hostsSlot: MediaSlot = {
  id: "wonder-hosts",
  bucket: "work",
  expects: "The hosts and rangers lined up on the red dirt at dusk",
  src: `${WONDER}/wonder-hosts.webp`,
  tone: "burnt",
};

/**
 * The three people in the hosts photograph the user identified on 9 Sep 2026,
 * left to right as they stand. The other five in frame are NOT named: they were
 * not identified, and guessing at a person in a photograph is not something a
 * build gets to do. So this is a partial index on purpose, and §10's pointer
 * interaction must read as "these three are named" rather than "five labels are
 * missing" — hovering a named figure lifts that one name; nothing appears over
 * anybody else.
 *
 * `left` / `top` are percentages of the photograph. `left` is the person's
 * own column; `top` is their CHEST, not their face — a label over somebody's
 * face is worse than no label at all, and that is what the first cut did
 * (corrected 9 Sep 2026 on user report). They are layout positions inside one
 * image, nothing more: the photograph is a `work`-bucket group portrait and
 * carries no place information.
 *
 * Portraits hold still (motion-grammar.md, the corollary on faces): the name is
 * brought up and the rest of the frame dims. The image plane never moves.
 *
 * Spellings and the form of address ("Uncle Vincent") are the user's own and
 * are not to be normalised to house style. Whether these three are content to
 * be named on the page at all is Steve's question at presentation, not ours.
 */
export const hostsPeople = [
  { name: "Uncle Vincent", left: 66, top: 62 },
  { name: "Graham", left: 74, top: 62 },
  { name: "Suzanne", left: 86, top: 66 },
] as const;

/** STORIES — one 320px plate per card, in `wonderStories.items` order. */
export const wonderStoryMedia: MediaSlot[] = [
  {
    id: "story-wattanuri",
    bucket: "cultural-site",
    expects: "The engraved wall, close",
    src: `${LIB}/engravings-hand.webp`,
    tone: "roasted",
  },
  {
    id: "story-foods",
    bucket: "work",
    expects: "Bush foods in hand",
    src: `${LIB}/work-seed.webp`,
    tone: "eucalyptus",
  },
  {
    id: "story-spring",
    bucket: "country",
    /* 10 September 2026: `wonder-spring-story.webp` was a byte-for-byte copy
       of the Highlights wall frame standing in for a spring that has not been
       photographed. Two names for one file, and the wrong subject under a
       spring's heading. The file was deleted and the slot rendered its tonal
       field until the real frame landed.
       14 September 2026: it landed. Origin: camera file `003A6336` (5040 ×
       3360), supplied by August the same day for this card. Derivative cut
       to the library's 2000 × 1054 with sharp, graded toward the two frames
       beside it — saturation eased, contrast lowered, a touch warmer — so the
       three cards read as one set. The master is not in the repo. Credit and
       permission follow the rest of the Wonder batch; confirm with Steve at
       presentation. */
    expects: "The spring holding water",
    src: `${WONDER}/wonder-story-spring-lake.webp`,
    tone: "evergreen",
  },
];
