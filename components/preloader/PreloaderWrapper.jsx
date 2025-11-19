"use client";

import { useState, useEffect, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Preloader from "./Preloader";
import { usePreloader } from "@/components/preloader/PreloaderContext";

// Content animation config
const CONTENT_CONFIG = {
  REVEAL_DELAY: 1500, // When to start revealing content (ms)
  ANIMATION_DURATION: 1, // Content fade/slide duration (seconds)
  ANIMATION_DELAY: 0.2, // Delay before content animation starts (seconds)
  INITIAL_Y_OFFSET: 200, // Initial Y position for content slide-up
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

    // Trigger content animation after preloader starts exiting
    // Works for both home page and route change pages
    const timer = setTimeout(() => {
      setIsLoading(false);
      if (!isRouteChange && typeof window !== "undefined") {
        sessionStorage.setItem("hasNavigated", "true");
      }
    }, CONTENT_CONFIG.REVEAL_DELAY);

    return () => clearTimeout(timer);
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
