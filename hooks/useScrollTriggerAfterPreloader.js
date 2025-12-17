"use client";

import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const useScrollTriggerAfterPreloader = (initCallback, options = {}) => {
  const { initDelay = 100 } = options;
  const isInitialized = useRef(false);
  const cleanupRef = useRef(null);
  const callbackRef = useRef(initCallback);

  // Keep callback ref updated
  callbackRef.current = initCallback;

  useEffect(() => {
    if (isInitialized.current) return;

    const initialize = () => {
      if (isInitialized.current) return;

      setTimeout(() => {
        ScrollTrigger.refresh();
        const cleanup = callbackRef.current();
        if (cleanup) cleanupRef.current = cleanup;
        isInitialized.current = true;
      }, initDelay);
    };

    const preloader = document.querySelector(".introduction");

    if (!preloader) {
      initialize();
      return;
    }

    const observer = new MutationObserver(() => {
      const preloader = document.querySelector(".introduction");
      if (!preloader || window.getComputedStyle(preloader).display === "none") {
        observer.disconnect();
        initialize();
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });
    observer.observe(preloader, {
      attributes: true,
      attributeFilter: ["style"],
    });

    return () => {
      observer.disconnect();
      if (cleanupRef.current) {
        cleanupRef.current();
        cleanupRef.current = null;
      }
      isInitialized.current = false;
    };
  }, [initDelay]);
};
