# Terminology sheet

*Last updated: 5 December 2026*

**Contact details — 5 December 2026, user direction (D5):** do not publish
email or phone details in the shared contact block due to suspected phishing.
Use the enquiry forms on Connect instead.

**On-Country** takes a capital O everywhere, mid-sentence included — branding
direction from the site-wide review (GA14, 13 November 2026).

**Partnerships, About and Living Work copy — 18 September 2026, user direction (D5):**
“Wi-Fi” is hyphenated and capitalised (Living Work communications and power
lists). “Secure ranger base” takes lower-case r and b. The Partnerships hero
and the Connect card use “A researcher On-Country is a guest On-Country … the
land and the peoples”, matching Truth. The About Reciprocity value and the
Partnerships §02 read “carry mutual responsibility … the land and the peoples”,
and the §02 eyebrow is “The responsibility”. The third research discipline is
“native foods and botanicals”, replacing “medicinal botany” on Partnerships
and in Truth's Open research paragraph.

**Truth copy — 18 September 2026, user direction (D5):** the Partnerships
paragraph uses “A researcher On-Country is a guest On-Country” and ends
“the land and the peoples.” The Rangers paragraph uses “one On-Country
managed this way”. These edits apply to narration, not recorded speech.

**Welcome heading — 18 September 2026, user direction (D5):** use
“Reconnection across time and peoples.” in the homepage welcome heading.

**Wonder card and shared footer — 18 September 2026, user direction (D5):**
the “A season of bush foods” description uses “the Country each one grows
out of.” X is removed from the shared footer's social links.

**Wonder formatting — 18 September 2026, user direction (D5):** use
“Finding food On-Country” and “care for and work On-Country” in the stay heading
and hosts paragraph. The Dates field ends “comfortable stretch” without a
trailing full stop, matching the other practical details.

**Homepage punctuation — 18 September 2026, user direction (D5):** added a
full stop after “Aramac” in the Iningai Nation introductory sentence, matching
the page's sentence formatting and the homepage draft.

**Shared loading interface — 11 September 2026, August (X7 / SYS-02):**
“You’re viewing” introduces the destination name on all public-page loads,
including link navigation, refresh and hard refresh. This is interface copy,
shared through `src/content/site.ts`; it adds no narrative or recorded words.

**Screenshot revisions — 11 September 2026, user direction (D5 / R24):** the
homepage welcome heading is “Reconnection across time and peoples.” Suzanne's
recorded core narrative is unchanged. About's large portrait uses the supplied,
identified Suzanne photograph, with alternative text “Suzanne Thompson on
Country, wearing a pink shirt and broad-brim hat.” The other team portraits
remain pending; no name is assigned to a stand-in.

**About navigation — 11 September 2026, user direction (D2):** the About group
contains “About YACHATDAC”, “Our people” and “Partners”, linking to `/about`,
`/our-people` and `/partnerships`. “Partners” is the navigation label for the
existing Partnerships page. The header and footer share these labels from
`src/content/site.ts`; the About draft records the same interface copy.

**Home painting display ? 9 September 2026:** screenshot excerpts read ?You are entering?, ?Turraburra?, and ?Story held in stone and starlight?. Turraburra names the property; the full hero sentence remains unchanged.


Homepage loading interface, 8 September 2026: “Loading homepage” is the accessible
label for the user-requested one-second percentage intro; it adds no narrative copy.

The Record's handprint opening adds two interface labels on 8 September 2026:
“Scroll into the record” and “Skip to the record”. These appear in the content
module and the Resources v1 draft's interface amendment; no recorded words change.

The Record loading interface, 9 September 2026: “Loading the record” is the
accessible label for resource progress, recorded in the Resources v1 amendment.

*Drafted 7 September 2026. Owner: August. Cultural authority: Suzanne Thompson.*

One page settling the site's words, so the review comments that arrived in
Round 1 (CR1, CR3, CR4, CR10) retire instead of repeating in Round 2.

## How to use this sheet — read this first

**This sheet does not block the build.** It is a record of the house style the
site is already written in, plus the questions still outstanding. Per **F8**
(build-first governance, pre-approval gates lifted 31 Aug), content changes
requested by Steve or August are applied when they are asked for, and this
sheet is updated to match — not consulted for permission first.

The order of operations is:

1. **Apply the change.** A request from Steve (FNAN) or a ruling from August is
   actioned in `src/content/` and the matching draft.
2. **Record it here**, in the same pass.
3. **Confirm with Suzanne** when the terminology package next goes to her.

Where this sheet and the built site disagree, **the site is what shipped and
this sheet is behind** — fix the sheet. The only entries that genuinely gate
anything are the two marked **⚠ NEEDS SUZANNE**, and even those gate
*publication of that specific word*, not the build.

---

## Part 1 — Settled house style

These are in use across the site and are not open questions.

| Term | Use | Not | Where it came from |
| --- | --- | --- | --- |
| **cultural heritage sites** | always | "cultural sites" | CR1, applied 28 Aug |
| **fire-stick farming** | the name of the practice | "cool burns", "cool burning", "right-way fire" | CR3, applied 28 Aug; the last exception closed with D17, 10 Sep |
| **Biological Sequestration** | the Living Work card title | "Carbon" | CR2, applied 28 Aug |
| **Country** (capitalised) | always, when it means Country | "country" | House style throughout; 367 uses |
| **Traditional Custodian** | the families who formed YACHATDAC | — | Used 12×, consistent |
| **Iningai** | the nation, the people, the Country, the lands | **"Innigai"** | See ⚠ R18 below |
| **Turraburra** | the property, since 1 Oct 2020 | "Gracevale" (except historically) | Correct in 83 places |
| **Terraburra** | **only** the 1884-map clan name | anything else | The two words are different things — see below |

### Turraburra and Terraburra are not a typo pair

Worth stating plainly, because it looks like an inconsistency and is not.
**Turraburra** is the property. **Terraburra** is the clan recorded on this
Country in an 1884 map, and the property is *named after* it. Both spellings
are correct, in their own sentence — "renamed it Turraburra, after the
Terraburra clan". Do not "fix" either one. Suzanne should still confirm the
clan spelling, since it comes from a colonial map.

### First person: who "we" and "our" mean

Settled 7 Sep, on August's ruling, answering CR10:

- **YACHATDAC speaking as itself** — "We manage Turraburra", "we renamed it",
  "we were formed by" — **keep the first person.** This is an Aboriginal
  corporation's own website; it is entitled to speak as itself.
- **The site narrating about Iningai people** — use the **third person**:
  "bought back for the Iningai people", "onto Iningai Country". Not "our
  people", not "our Country".
- **Inside a quotation** — change nothing, ever. See Part 2.

---

## Part 2 — The rule that outranks the rest

**Nobody's recorded words are edited to match this sheet.**

Applies to Suzanne Thompson's quotations on Truth, Graham Ambridge's
description of himself on Our People, and any recorded speech added later. If
a term in this sheet appears inside a quotation, it stays as spoken, and the
question goes to the speaker.

Two live instances:

- **`src/content/truth.ts:360`** — Suzanne's quote contains both "the settlers
  had all come" and "our people were off their lands", the two words CR4 and
  CR10 asked to change. **Left exactly as spoken.** Both requests are put to
  her as questions in the Truth v3 draft.
- **`src/content/our-people.ts:80`** — Graham Ambridge "speaks to the settler
  side of this history, which is his own". **Keeps "settler".** His own word
  about himself.

**D15** (who may edit a recorded quotation) is still formally open. This rule
is how the site behaves in the meantime.

---

## Part 3 — Open, and who answers

### ⚠ NEEDS SUZANNE — the Iningai spelling (R18)

The evidence is lopsided but it is still not a ruling. **148** uses of
*Iningai* across `src/content/` and the drafts, plus the Taçon et al. citation
carried on Truth. **Innigai** appears in Steve's WhatsApp messages and, in this
repo, only inside code comments explaining that we did not adopt it.

The site ships **Iningai** on the weight of that evidence. It is the name of a
nation and it should be confirmed by Suzanne regardless of which way it falls.

### ⚠ NEEDS SUZANNE — "Indigenous" vs "First Nations"

Steve, 15:34: *"triple-check"* these. Current state is a genuine mix —
**Indigenous** 23×, **First Nations** 13×, **Aboriginal** 24× (largely in
YACHATDAC's own registered name, which cannot change). No rule has been
applied, because none has been given. **D16** owes this.

### CR3 leftovers — swept 7 Sep

Four live strings had been missed by the 28 Aug pass (three of them image
`expects` / `subject` text, which screen readers read aloud, so they are
published words). Found and swept the same day:

- `src/content/kit.ts:357` — carried **both** retired terms, "A cool burn —
  right-way fire, black ash not scorched ground". Now: *"Fire-stick farming —
  black ash, not scorched ground"*. Rewritten rather than substituted, per
  CR3's own instruction that manner-phrasings be rewritten.
- `src/content/record-media.ts:167` — "after a cool burn" → *"after fire-stick
  farming"*.
- `src/content/truth-media.ts:45` — "— right-way fire" → *"— fire-stick
  farming"*.
- `src/content/lofi/*` — **deliberately left**. Lo-fi is served only under
  `/lab/lofi`, is superseded by the hi-fi build, and is a record of what the
  lo-fi build said. Same reasoning CR3 used to leave `docs/content/STATUS.md`
  alone: historical, not live copy.

No live use of "cool burn" or "right-way fire" now remains anywhere in the
built site. The last exception closed on 10 September 2026 — see below.

### D17 — resolved, 10 September 2026

The carve-out is gone. The article formerly at
`right-way-fire-and-the-carbon-in-the-soil` is now
**`fire-stick-farming-and-the-carbon-in-the-soil`**, titled *"Fire-stick
farming and the carbon in the soil"*, and Truth's link to it moved with it.
August's direction, taking option 1 of the three D17 listed: rename the title
and the slug together.

The reasoning: Steve's instruction (15:15) was to replace the term **across the
site**, an article title is copy and therefore covered by **D5**, and nothing
is published, so the rename costs a redirect and nothing else. It also answers
the wider question D17 was really asking — **Record article slugs track their
titles, and a rename ships with a permanent redirect**, the pattern
`/resources` → `/the-record` already set. The old route 301s in
`next.config.ts`.

The supplied v1 draft keeps `/resources/…` on all thirteen items, as it was
received; the code routes `/the-record/…`.

---

## Part 4 — Approval

Suzanne's approval is the one that counts, relayed by August per **D14** and
recorded with the real approver's name, date and basis per **R10**. A tick from
a team member is not the cultural approval.

Against the deliverable's acceptance criteria:

| Criterion | State |
| --- | --- |
| Iningai spelling confirmed with Suzanne | ⚠ open — evidence gathered, ruling outstanding |
| First-person voice ruling recorded | ✅ recorded (Part 1), pending Suzanne's confirmation |
| "Indigenous" / "First Nations" usage ruled | ⚠ open — no rule given |
| Fire-stick farming entry present | ✅ present; four missed strings swept 7 Sep |
| Suzanne's approval relayed and attributed | ⚠ open |


**Home Truth timeline, 9 September 2026 (user direction):** Figma Homepage Prototype frames 3371:45208, 45418, 45628, 45839, 46050, 46261 and 46472 supply display years 1861, 1871, 1881, 1891, 1896, 1902 and 2026 respectively. These are prototype labels, not newly researched dates. Draft wording remains authoritative: the Landsborough sentence retains "Iningai Country" where Figma says "our Country".


## The Record article revisions — 11 September 2026

Eleven supplied PDFs are applied under D5/F8 in the article drafts and
`src/content/record-articles.ts`; catalogue titles and standfirsts match.

- Wattanuri is now **“Wattanuri, and the ones he followed.”**, the new supplied
  title; its existing `wattanuri-and-the-ones-he-followed` path already matches.
- CR3/D17 remains applied: **“Fire-stick farming and the carbon in the soil.”**
  replaces the older PDF title. Narration says “burned and managed through
  fire-stick farming, the Iningai way” and “Fire-stick farming works differently.”
- CR4 applies outside speech: George Porter is a **colonist** in the Gracevale
  article. Mitchell narration uses **Country** where referring to Country.
- **Terraburra** remains the historical clan name; **Turraburra** the property.
  The supplied Gracevale paragraph conflates the map name and property spelling;
  that draft discrepancy is recorded in the revision readme, not silently rewritten.
- The PDFs' first-person narration is retained as YACHATDAC's supplied voice.
  Suzanne's and Mitchell's quotations remain verbatim. The buyback queries
  `[Cheryl?]`, `[Ed Wood?]`, `[Steve?]`, `[Trish?]` remain explicit.
- **Eco Sounds register** names the local collection; **Ecosounds** names QUT's
  platform, as supplied. **Rainbow Carbon** remains the supplied framework name.
- The deed photo caption remains “Signing the deed of grant, 12:15pm, Friday
  26 June 2026.” Image descriptions state visible subjects; the supplied
  hand-stencil image is not described as a mud-wasp nest.
