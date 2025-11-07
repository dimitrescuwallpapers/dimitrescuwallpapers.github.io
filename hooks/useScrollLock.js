"use client";

import { useEffect } from "react";

/**
 * Custom hook that prevents scrolling while active
 * Locks the window at position 0,0 and prevents all scroll methods
 * @param {boolean} isActive - Whether the scroll lock should be active (default: true)
 * @returns {void}
 */
export const useScrollLock = (isActive = true) => {
  useEffect(() => {
    if (!isActive) return;

    // Get current scroll position
    const scrollPosition =
      window.pageYOffset || document.documentElement.scrollTop;
    window.scrollTo(0, 0);

    // Lock body position
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollPosition}px`;
    document.body.style.width = "100%";
    document.documentElement.style.overflow = "hidden";

    // Prevent scroll events
    const preventScroll = (e) => {
      e.preventDefault();
      e.stopPropagation();
      window.scrollTo(0, 0);
      return false;
    };

    const preventScrollPassive = (e) => {
      e.preventDefault();
      window.scrollTo(0, 0);
    };

    // Prevent keyboard scrolling
    const preventKeyScroll = (e) => {
      if (
        [
          "ArrowUp",
          "ArrowDown",
          "PageUp",
          "PageDown",
          "Home",
          "End",
          " ",
        ].includes(e.key)
      ) {
        e.preventDefault();
        window.scrollTo(0, 0);
      }
    };

    // Add event listeners to prevent all scroll methods
    window.addEventListener("scroll", preventScroll, { passive: false });
    window.addEventListener("wheel", preventScrollPassive, { passive: false });
    window.addEventListener("touchmove", preventScrollPassive, {
      passive: false,
    });
    window.addEventListener("keydown", preventKeyScroll);

    // Continuously reset scroll position as a fallback
    const scrollInterval = setInterval(() => {
      window.scrollTo(0, 0);
    }, 10);

    // Cleanup: restore scrolling when component unmounts
    return () => {
      clearInterval(scrollInterval);
      window.removeEventListener("scroll", preventScroll);
      window.removeEventListener("wheel", preventScrollPassive);
      window.removeEventListener("touchmove", preventScrollPassive);
      window.removeEventListener("keydown", preventKeyScroll);
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.documentElement.style.overflow = "";
      window.scrollTo(0, scrollPosition);
    };
  }, [isActive]);
};
