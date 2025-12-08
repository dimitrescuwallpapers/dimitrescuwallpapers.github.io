"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Preloader from "./Preloader";
import { usePreloader } from "@/components/preloader/PreloaderContext";

// Content animation config
const CONTENT_CONFIG = {
  ANIMATION_DURATION: 1, // Content fade/slide duration (seconds)
  ANIMATION_DELAY: 0.2, // Delay before content animation starts (seconds)
  INITIAL_Y_OFFSET: 200, // Initial Y position for content slide-up
  MAX_WAIT_TIME: 8000, // Maximum time to wait for content to load (ms) - safety timeout
  PRELOADER_EXIT_DURATION: 1100, // Preloader exit animation duration (ms) - matches slideUp animation (0.8s + 0.3s delay)
  MIN_DISPLAY_TIME_HOME: 1750, // Minimum display time for home page (ms) - ensures text animation completes (1s delay + 0.75s duration)
  MIN_DISPLAY_TIME_ROUTE: 1250, // Minimum display time for route changes (ms) - ensures text animation completes (0.5s delay + 0.75s duration)
  CONTENT_REVEAL_DELAY_DIRECT: 200, // For direct access (URL, refresh, back/forward) - shorter for faster reveal
  CONTENT_REVEAL_DELAY_ROUTE: 1100, // For route changes via PreloaderLink - matches full preloader exit animation
};

export default function PreloaderWrapper({
  children,
  isRouteChange = false,
  text, // Fallback preloader text - used when page is accessed directly (URL, refresh, browser back/forward)
  text2, // Optional second text (shows after dot)
  text3, // Optional third text (shows after second dot)
  // When navigating via PreloaderLink, the context preloader is shown instead
}) {
  const { hidePreloader } = usePreloader();
  const contentReadyCallbackRef = useRef(null);

  // Helper to safely check sessionStorage
  const getSessionStorage = (key) => {
    if (typeof window === "undefined") return null;
    return sessionStorage.getItem(key);
  };

  // Helper to check if page was loaded via refresh
  const isPageRefresh = () => {
    if (typeof window === "undefined") return false;
    // Check using Performance Navigation API
    const navigation = performance.getEntriesByType("navigation")[0];
    if (navigation) {
      return navigation.type === "reload";
    }
    return false;
  };

  // Check if we're navigating from header - if so, skip showing preloader
  // Check this synchronously before any state initialization
  const headerNavOnMount = getSessionStorage("headerNavigation") === "true";

  const [isHeaderNavigation, setIsHeaderNavigation] =
    useState(headerNavOnMount);

  // For home page (isRouteChange=false), show preloader on initial load unless navigating from header
  // For route change pages, show preloader unless navigating from header
  const [isLoading, setIsLoading] = useState(() => {
    // If navigating from header, skip local preloader (global one is already shown)
    if (headerNavOnMount) {
      return false;
    }

    // Show preloader for home page on initial load, or for route change pages
    if (!isRouteChange) {
      // Home page: show preloader on initial load OR on page refresh
      const hasNavigated = getSessionStorage("hasNavigated");
      const isRefresh = isPageRefresh();
      // Show preloader if it's a refresh OR if it's the first visit
      return isRefresh || !hasNavigated;
    }

    // Route change pages: show preloader
    return true;
  });

  useEffect(() => {
    // If navigating from header, hide global preloader and clear flag
    if (isHeaderNavigation) {
      // Small delay to ensure smooth transition
      const hideTimer = setTimeout(() => {
        hidePreloader();
        if (typeof window !== "undefined") {
          sessionStorage.removeItem("headerNavigation");
        }
        setIsHeaderNavigation(false);
        // Still animate content but without preloader
        // Set loading to false immediately so content can animate
        setIsLoading(false);
      }, 100);

      return () => clearTimeout(hideTimer);
    }

    // If it's a refresh on home page, clear the hasNavigated flag
    if (!isRouteChange && isPageRefresh() && typeof window !== "undefined") {
      sessionStorage.removeItem("hasNavigated");
    }

    // Wait for content to be ready before starting exit animation
    // Use document.readyState and images/fonts loaded
    let hasTriggered = false;
    let checkInterval = null;
    const startTime = Date.now();

    const triggerContentReady = () => {
      if (hasTriggered) return;
      hasTriggered = true;

      if (checkInterval) {
        clearInterval(checkInterval);
      }

      const elapsedTime = Date.now() - startTime;
      const minDisplayTime = isRouteChange
        ? CONTENT_CONFIG.MIN_DISPLAY_TIME_ROUTE
        : CONTENT_CONFIG.MIN_DISPLAY_TIME_HOME;

      // Calculate how much longer we need to wait to meet minimum display time
      const remainingTime = Math.max(0, minDisplayTime - elapsedTime);

      // Wait for minimum display time before triggering exit
      setTimeout(() => {
        // Trigger preloader exit
        if (contentReadyCallbackRef.current) {
          contentReadyCallbackRef.current();
        }

        // Use different delays based on access type
        const contentRevealDelay = isDirectAccess
          ? CONTENT_CONFIG.CONTENT_REVEAL_DELAY_DIRECT
          : CONTENT_CONFIG.CONTENT_REVEAL_DELAY_ROUTE;

        // Start content animation immediately or with minimal delay to play in parallel
        setTimeout(() => {
          setIsLoading(false);
          if (!isRouteChange && typeof window !== "undefined") {
            sessionStorage.setItem("hasNavigated", "true");
          }
        }, contentRevealDelay);
      }, remainingTime);
    };

    const checkContentReady = () => {
      if (document.readyState === "complete") {
        const images = document.querySelectorAll("img");

        if (images.length === 0) {
          triggerContentReady();
          return;
        }

        const allImagesLoaded = Array.from(images).every(
          (img) => img.complete && img.naturalHeight !== 0
        );

        if (allImagesLoaded) {
          triggerContentReady();
        }
      }
    };

    // Maximum timeout to prevent infinite waiting
    const maxWaitTimer = setTimeout(() => {
      console.log(
        "Preloader: Maximum wait time reached, forcing content reveal"
      );
      triggerContentReady();
    }, CONTENT_CONFIG.MAX_WAIT_TIME);

    // Start checking immediately
    if (document.readyState === "complete") {
      checkContentReady();
    } else {
      window.addEventListener("load", checkContentReady, { once: true });
    }

    // Poll for content readiness every 100ms
    checkInterval = setInterval(checkContentReady, 100);

    return () => {
      clearTimeout(maxWaitTimer);
      if (checkInterval) {
        clearInterval(checkInterval);
      }
      window.removeEventListener("load", checkContentReady);
    };
  }, [isRouteChange, isHeaderNavigation, hidePreloader]);

  // Memoize content animation config
  // Apply animation for both home page and route change pages
  const contentAnim = useMemo(
    () => ({
      initial: {
        y: CONTENT_CONFIG.INITIAL_Y_OFFSET,
        opacity: 0,
      },
      animate: {
        y: 0,
        opacity: 1,
        transition: {
          duration: CONTENT_CONFIG.ANIMATION_DURATION,
          ease: [0.76, 0, 0.24, 1],
          delay: CONTENT_CONFIG.ANIMATION_DELAY,
        },
      },
    }),
    []
  );

  // Determine if this is a direct access (not from PreloaderLink)
  const isDirectAccess = !isHeaderNavigation;

  // Double-check the flag in render to prevent showing preloader if flag was set
  // This handles cases where flag is set after initial state but before render
  const shouldShowPreloader =
    isLoading && getSessionStorage("headerNavigation") !== "true";

  return (
    <>
      <AnimatePresence mode="wait">
        {shouldShowPreloader && (
          <Preloader
            isRouteChange={isRouteChange}
            text={text}
            text2={text2}
            text3={text3}
            isDirectAccess={isDirectAccess}
            contentReadyCallbackRef={contentReadyCallbackRef}
          />
        )}
      </AnimatePresence>

      <motion.div
        variants={contentAnim}
        initial="initial"
        animate={!isLoading ? "animate" : ""}
      >
        {children}
      </motion.div>
    </>
  );
}
