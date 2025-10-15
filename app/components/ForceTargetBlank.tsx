"use client";

import { useEffect } from "react";

export default function ForceTargetBlank() {
  useEffect(() => {
    if (typeof document === "undefined") return;

    const isExternalLink = (el: HTMLAnchorElement) => {
      const href = (el.getAttribute('href') || '').trim();
      if (!href) return false;
      // ignore anchors that are clearly internal or non-HTTP
      if (href.startsWith('#') || href.startsWith('/') || href.startsWith('mailto:') || href.startsWith('tel:')) return false;
      try {
        const url = new URL(href, location.href);
        return url.protocol.startsWith('http') && url.origin !== location.origin;
      } catch (e) {
        // If URL parsing fails, treat absolute http(s) as external
        return href.startsWith('http://') || href.startsWith('https://');
      }
    };

    const setAttrs = (el: Element) => {
      if (!(el instanceof HTMLAnchorElement)) return;
      try {
        if (!isExternalLink(el)) return; // only modify truly external links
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
    // Only observe added/removed nodes under the main post content container to
    // limit work and avoid globally reacting to unrelated DOM changes.
    const root = document.querySelector('.post-content') || document.body;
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

    mo.observe(root, { childList: true, subtree: true });

    return () => mo.disconnect();
  }, []);

  return null;
}
