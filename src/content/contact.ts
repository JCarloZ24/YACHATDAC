/**
 * The "Get in touch" block.
 *
 * Source of truth: the identical closing sections of
 * docs/content/drafts/about/YACHATDAC-About-Copy-v1.md and
 * docs/content/drafts/our-people/YACHATDAC-OurPeople-Copy-v1.md (decision D5).
 * Both v1 drafts carry the same block word for word, so it lives here once and
 * both pages import it — and so does /connect, which every other page links to
 * without there being a Connect draft of its own.
 *
 * 5 Dec 2026, user direction (D5): do not publish email or phone details
 * because of suspected phishing. The enquiry forms are the contact path.
 * Remaining unconfirmed address details retain their pending markers.
 */

export type ContactDetail = {
  label: string;
  /** Confirmed value, or the shape of the value still being chased. */
  value: string;
  /** True while the draft still has this in square brackets. */
  pending?: boolean;
  /** Protocol to link with, once confirmed. Ignored while pending. */
  href?: "mailto" | "tel";
};

export const contactDetails: readonly ContactDetail[] = [
  {
    label: "Office",
    value: "Barcaldine, Central Western Queensland",
  },
  { label: "Street address", value: "To be confirmed", pending: true },
  { label: "Postal", value: "PO Box, Barcaldine QLD 4725", pending: true },
  { label: "Registration", value: "ICN 8437 · ABN 19 845 146 793" },
];

/**
 * Enquiry forms — Action Network, supplied by the YACHATDAC team 4 Dec 2026
 * in answer to the site-wide review (GA6, GA10), embedded on /connect at the
 * team's request. They replace a published email address and phone number.
 */
export const enquiryForms = [
  { key: "general", title: "General enquiry", slug: "contact-form-25" },
  { key: "guest", title: "Guest enquiry", slug: "guest-form" },
  { key: "partnership", title: "Partnership enquiry", slug: "partnership-query" },
  { key: "research", title: "Research enquiry", slug: "research-query" },
] as const;

/** Mailing list, supplied the same day. */
export const subscribeForm = {
  title: "Subscribe to updates",
  slug: "subscribe-to-updates-10",
} as const;

/**
 * The router — "Different things go to different people."
 *
 * Worth keeping as four separate destinations rather than one form. A school
 * booking and a research partnership are answered by different people out of
 * different inboxes, and the draft says so in as many words.
 */
export const contactRoutes = {
  title: "What are you after?",
  lede: "Different things go to different people. Tell us which and it reaches the right person faster.",
  routes: [
    {
      title: "Coming on Country",
      description: "Guesting, school groups, bookings",
      href: "/wonder",
    },
    {
      title: "Research or partnership",
      description: "Universities, funders, brands",
      /*
        Was /truth#partner — a card inside Truth's descent. /partnerships is
        the dedicated page, Final under D22, and it is where Connect's own
        "Ways in" already sent this. The two disagreed; this is the one that
        matches the page that exists.
      */
      href: "/partnerships",
    },
    /*
      These two pointed at /connect — which is a link back to itself, because
      ContactBlock renders on /connect as well as on About, Our People and
      Partnerships. Retargeted to the destinations src/app/connect/page.tsx
      already routes the same two things to, so the router now works from
      every page that carries it.
    */
    {
      title: "Ranger exchange",
      description: "Other First Nations groups",
      href: "/living-work#rangers",
    },
    {
      title: "Something for the record",
      description: "Photographs, papers, family records",
      href: "/the-record",
    },
  ],
} as const;
