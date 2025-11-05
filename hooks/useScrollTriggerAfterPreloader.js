"use client";

import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Custom hook that waits for the preloader to finish before initializing ScrollTriggers
 * @param {Function} initCallback - Callback function that initializes ScrollTriggers
 * @param {Object} options - Optional configuration
 * @param {number} options.checkDelay - Delay before starting to check for preloader (default: 200ms)
 * @param {number} options.initDelay - Delay after preloader disappears before initializing (default: 300ms)
 * @param {boolean} options.enableResizeRefresh - Whether to refresh on window resize (default: true)
 */
export const useScrollTriggerAfterPreloader = (initCallback, options = {}) => {
  const {
    checkDelay = 200,
    initDelay = 300,
    enableResizeRefresh = true,
  } = options;

  const isInitialized = useRef(false);
  const cleanupRef = useRef(null);
  const callbackRef = useRef(initCallback);

  // Update callback ref when it changes
  useEffect(() => {
    callbackRef.current = initCallback;
  }, [initCallback]);

  useEffect(() => {
    // Prevent double initialization
    if (isInitialized.current) return;

    // Check if preloader is still active
    const checkPreloader = () => {
      const preloader = document.querySelector(".introduction");
      const isVisible =
        preloader &&
        (preloader.offsetParent !== null ||
          window.getComputedStyle(preloader).display !== "none");

      if (isVisible) {
        // Preloader is still visible, wait a bit more
        setTimeout(checkPreloader, 100);
      } else {
        // Preloader is gone, wait a bit for exit animation to complete, then initialize
        setTimeout(() => {
          if (!isInitialized.current && callbackRef.current) {
            // Small delay to ensure DOM is fully ready
            setTimeout(() => {
              ScrollTrigger.refresh();
            }, 100);

            // Call the initialization callback
            const cleanup = callbackRef.current();

            // Store cleanup function if provided
            if (cleanup) {
              cleanupRef.current = cleanup;
            }

            isInitialized.current = true;
          }
        }, initDelay);
      }
    };

    // Start checking after a short delay to allow initial render
    const checkTimeout = setTimeout(checkPreloader, checkDelay);

    // Refresh on window resize
    const handleResize = () => {
      if (isInitialized.current) {
        ScrollTrigger.refresh();
      }
    };

    if (enableResizeRefresh) {
      window.addEventListener("resize", handleResize);
    }

    // Cleanup function
    return () => {
      clearTimeout(checkTimeout);
      if (enableResizeRefresh) {
        window.removeEventListener("resize", handleResize);
      }
      // Call stored cleanup function if it exists
      if (cleanupRef.current) {
        cleanupRef.current();
        cleanupRef.current = null;
      }
      isInitialized.current = false;
    };
  }, [checkDelay, initDelay, enableResizeRefresh]);
};
