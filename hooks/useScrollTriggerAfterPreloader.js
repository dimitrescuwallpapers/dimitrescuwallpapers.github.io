"use client";

import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * @param {Function} initCallback
 * @param {Object} options
 * @param {number} options.initDelay
 */
export const useScrollTriggerAfterPreloader = (initCallback, options = {}) => {
  const { initDelay = 300 } = options;
  const isInitialized = useRef(false);
  const cleanupRef = useRef(null);

  useEffect(() => {
    if (isInitialized.current) return;

    const initialize = () => {
      if (isInitialized.current) return;

      setTimeout(() => {
        ScrollTrigger.refresh();
        const cleanup = initCallback();
        if (cleanup) cleanupRef.current = cleanup;
        isInitialized.current = true;
      }, initDelay);
    };

    const preloader = document.querySelector(".introduction");

    if (!preloader) {
      // No preloader found, initialize immediately
      initialize();
      return;
    }

    // Use MutationObserver to watch for preloader removal/hiding
    const observer = new MutationObserver(() => {
      const preloader = document.querySelector(".introduction");
      if (!preloader || window.getComputedStyle(preloader).display === "none") {
        observer.disconnect();
        initialize();
      }
    });

    // Observe body for child changes and preloader for attribute changes
    observer.observe(document.body, { childList: true, subtree: true });
    observer.observe(preloader, {
      attributes: true,
      attributeFilter: ["style"],
    });

    // Cleanup
    return () => {
      observer.disconnect();
      if (cleanupRef.current) {
        cleanupRef.current();
        cleanupRef.current = null;
      }
      isInitialized.current = false;
    };
  }, [initCallback, initDelay]);
};
