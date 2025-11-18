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
  const { markPreloaderReady } = usePreloader();

  // Helper to safely check sessionStorage
  const getSessionStorage = (key) => {
    if (typeof window === "undefined") return null;
    return sessionStorage.getItem(key);
  };

  // Check if we're navigating from header - if so, skip showing preloader
  const [isHeaderNavigation, setIsHeaderNavigation] = useState(() => {
    return getSessionStorage("headerNavigation") === "true";
  });

  // For home page (isRouteChange=false), show preloader on initial load unless navigating from header
  // For route change pages, show preloader unless navigating from header
  const [isLoading, setIsLoading] = useState(() => {
    // If navigating from header, keep content hidden until global preloader finishes
    if (isHeaderNavigation) {
      return true;
    }

    // Show preloader for home page on initial load, or for route change pages
    if (!isRouteChange) {
      // Home page: check if it's initial load
      return !getSessionStorage("hasNavigated");
    }

    // Route change pages: show preloader
    return true;
  });

  useEffect(() => {
    // If navigating from header, let global preloader know when to exit
    if (isHeaderNavigation) {
      const checkPageReady = () => {
        // Check if page is already loaded
        if (
          typeof window !== "undefined" &&
          document.readyState === "complete"
        ) {
          // Page is already loaded, mark ready immediately (with minimal delay for smooth animation)
          const readyTimer = setTimeout(() => {
            if (markPreloaderReady) {
              markPreloaderReady();
            }
            if (typeof window !== "undefined") {
              sessionStorage.removeItem("headerNavigation");
            }
            setIsHeaderNavigation(false);
            setIsLoading(false);
          }, 400); // Minimal delay for smooth transition

          return () => clearTimeout(readyTimer);
        } else {
          // Wait for page to load
          const handleLoad = () => {
            if (markPreloaderReady) {
              markPreloaderReady();
            }
            if (typeof window !== "undefined") {
              sessionStorage.removeItem("headerNavigation");
            }
            setIsHeaderNavigation(false);
            setIsLoading(false);
          };

          window.addEventListener("load", handleLoad);

          // Fallback: if load event doesn't fire within reasonable time, proceed anyway
          const fallbackTimer = setTimeout(() => {
            window.removeEventListener("load", handleLoad);
            handleLoad();
          }, 3000); // Max 3 seconds wait

          return () => {
            window.removeEventListener("load", handleLoad);
            clearTimeout(fallbackTimer);
          };
        }
      };

      return checkPageReady();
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
  }, [isRouteChange, isHeaderNavigation, markPreloaderReady]);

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

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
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
