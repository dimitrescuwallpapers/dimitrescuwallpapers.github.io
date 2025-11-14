"use client";

import { useEffect } from "react";

/**
 * Prevents scrolling while active by locking body position
 * @param {boolean} isActive - Whether scroll lock is enabled (default: true)
 */
export const useScrollLock = (isActive = true) => {
  useEffect(() => {
    if (!isActive) return;

    const { body } = document;

    // Scroll to top immediately to prevent jump
    window.scrollTo(0, 0);

    // Store original styles
    const originalStyles = {
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
    };

    // Lock scroll at top position
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = "0px";
    body.style.width = "100%";

    // Cleanup
    return () => {
      // Restore original styles
      Object.assign(body.style, originalStyles);

      // Keep at top when unlocking
      window.scrollTo(0, 0);
    };
  }, [isActive]);
};
