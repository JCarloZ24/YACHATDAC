"use client";

import { useEffect, useState } from "react";
import { ActionNetworkForm } from "@/components/ui/ActionNetworkForm";
import { enquiryForms, subscribeForm } from "@/content/contact";

/**
 * §03 · Send us a message — replaces "No form, and that is on purpose".
 *
 * 4 Dec 2026: the team supplied Action Network forms and asked for them to be
 * embedded. R9 (no form before Privacy/Terms exist) is overridden by that
 * direction; the forms post to Action Network, whose own privacy terms apply.
 * One form shows at a time; `?form=<key>` (the footer links) picks it.
 */
export function EnquiryForms() {
  const [active, setActive] = useState<string>(enquiryForms[0].key);

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("form");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- URL is client-only
    if (wanted && enquiryForms.some((f) => f.key === wanted)) setActive(wanted);
  }, []);

  const form = enquiryForms.find((f) => f.key === active) ?? enquiryForms[0];

  return (
    <>
      <div role="tablist" aria-label="Kind of enquiry" className="mt-10 flex flex-wrap gap-3">
        {enquiryForms.map((f) => (
          <button
            key={f.key}
            type="button"
            role="tab"
            aria-selected={f.key === active}
            onClick={() => setActive(f.key)}
            className="eyebrow rounded-full border-[1.5px] border-gold px-5 py-3 text-[0.8125rem] tracking-[0.16em] text-gold transition-colors duration-(--dur-small) ease-quiet hover:bg-gold/15 aria-selected:bg-gold aria-selected:text-charcoal lg:text-sm"
          >
            {f.title}
          </button>
        ))}
      </div>

      <div role="tabpanel" className="mt-8 rounded-xs bg-canvas p-5 text-charcoal sm:p-8">
        <ActionNetworkForm key={form.slug} slug={form.slug} />
      </div>
    </>
  );
}

export function SubscribeForm() {
  return (
    <div className="rounded-xs bg-canvas p-5 text-charcoal sm:p-8">
      <ActionNetworkForm slug={subscribeForm.slug} />
    </div>
  );
}
