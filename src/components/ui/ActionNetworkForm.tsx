"use client";

import { useEffect, useRef } from "react";

/**
 * Embeds an Action Network form (4 Dec 2026, team request: "embed these forms
 * … as opposed to linking to the external page").
 *
 * The vendor snippet is a <link>, a <script> and a target div with the id
 * `can-form-area-<slug>`. The script reads `document.currentScript` to find
 * itself and inserts its inner script after it, which then fills the div — so
 * it has to be appended as a real element on mount, not rendered by React.
 * Remounting (route change, tab switch) clears the div and loads it again.
 */
const STYLESHEET = "https://actionnetwork.org/css/style-embed-v3.css";

export function ActionNetworkForm({ slug }: { slug: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    if (!document.querySelector(`link[href="${STYLESHEET}"]`)) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = STYLESHEET;
      document.head.appendChild(link);
    }

    el.innerHTML = "";
    const target = document.createElement("div");
    target.id = `can-form-area-${slug}`;
    target.style.width = "100%";
    const script = document.createElement("script");
    script.src = `https://actionnetwork.org/widgets/v6/form/${slug}?format=js&source=widget`;
    script.async = true;
    el.appendChild(script);
    el.appendChild(target);

    return () => {
      el.innerHTML = "";
    };
  }, [slug]);

  return <div ref={host} className="action-network-embed min-h-[24rem]" />;
}
