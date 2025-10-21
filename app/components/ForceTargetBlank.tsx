"use client";

import { useEffect } from "react";

export default function ForceTargetBlank() {
  useEffect(() => {
    if (typeof document === "undefined") return;

    const setAttrs = (el: Element) => {
      if (!(el instanceof HTMLAnchorElement)) return;
      try {
        el.setAttribute("target", "_blank");
        const existing = (el.getAttribute("rel") || "").split(/\s+/).filter(Boolean);
        const relSet = new Set(existing);
        relSet.add("noopener");
        relSet.add("noreferrer");
        el.setAttribute("rel", Array.from(relSet).join(" "));
      } catch (e) {
        // ignore
      }
    };

    const applyToMatches = () => {
      const anchors = document.querySelectorAll('a.special-link, .post-content a, .prose a');
      anchors.forEach((a) => setAttrs(a));
    };

    // Initial pass
    applyToMatches();

    // Watch for dynamically inserted anchors (e.g. client-side hydration/MDX content)
    // Only observe added/removed nodes (childList) to avoid reacting to attribute
    // mutations that we themselves perform. Observing attributes here can create
    // a feedback loop where setting rel/target triggers the observer again.
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === "childList") {
          m.addedNodes.forEach((node) => {
            if (node instanceof Element) {
              try {
                if (node.matches && node.matches('a.special-link, .post-content a, .prose a')) {
                  setAttrs(node);
                }
                node.querySelectorAll && node.querySelectorAll('a.special-link, .post-content a, .prose a').forEach((a) => setAttrs(a));
              } catch (e) {
                // ignore matching errors on exotic nodes
              }
            }
          });
        }
      }
    });

    mo.observe(document.body, { childList: true, subtree: true });

    return () => mo.disconnect();
  }, []);

  return null;
}
