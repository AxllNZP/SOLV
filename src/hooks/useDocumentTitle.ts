"use client";

import { useEffect } from "react";

/**
 * Static metadata stays in English; the tab title follows the selected language.
 * Next re-applies its own title after hydration, so this keeps ours while the
 * visitor stays on the same path.
 */
export function useDocumentTitle(title: string) {
  useEffect(() => {
    const path = window.location.pathname;
    const apply = () => {
      if (window.location.pathname === path && document.title !== title) document.title = title;
    };
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { subtree: true, childList: true, characterData: true });
    return () => observer.disconnect();
  }, [title]);
}
