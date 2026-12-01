"use client";

import { useEffect } from "react";

/**
 * Discourages saving product photos: on any <img data-protect-image> it blocks the
 * right-click menu ("Save image as…", "Copy image"), dragging the image out to the
 * desktop, and (with the CSS in globals.css) the long-press "Save image" sheet on phones.
 *
 * This is a deterrent, not real protection. The image file still reaches the browser,
 * so anyone can take it with a screenshot, the browser's DevTools or "View page source".
 *
 * One listener on the document instead of one per image, so it also covers images that
 * appear later (search results, the zoom view, the next page of the catalogue).
 */
const SELECTOR = "img[data-protect-image]";

export default function ImageProtection() {
  useEffect(() => {
    const block = (e: Event) => {
      const target = e.target;
      if (target instanceof Element && target.closest(SELECTOR)) e.preventDefault();
    };
    document.addEventListener("contextmenu", block, true);
    document.addEventListener("dragstart", block, true);
    return () => {
      document.removeEventListener("contextmenu", block, true);
      document.removeEventListener("dragstart", block, true);
    };
  }, []);

  return null;
}
