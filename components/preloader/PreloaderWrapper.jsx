"use client";

import { useState, useEffect, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import HomePreloader from "./preloader";
import { usePreloader } from "@/contexts/PreloaderContext";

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
  // When navigating via PreloaderLink, the context preloader is shown instead
}) {
  const { hidePreloader } = usePreloader();
  // Check if we're navigating from header - if so, skip showing preloader
  const [isHeaderNavigation, setIsHeaderNavigation] = useState(() => {
    if (typeof window !== "undefined") {
      return sessionStorage.getItem("headerNavigation") === "true";
    }
    return false;
  });
  const [isLoading, setIsLoading] = useState(
    isRouteChange && !isHeaderNavigation
  );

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

    if (isRouteChange) {
      // Trigger content animation after preloader starts exiting
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, CONTENT_CONFIG.REVEAL_DELAY);

      return () => clearTimeout(timer);
    }
  }, [isRouteChange, isHeaderNavigation, hidePreloader]);

  // Memoize content animation config
  const contentAnim = useMemo(
    () => ({
      initial: {
        y: isRouteChange ? CONTENT_CONFIG.INITIAL_Y_OFFSET : 0,
        opacity: isRouteChange ? 0 : 1,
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
    [isRouteChange]
  );

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <HomePreloader isRouteChange={isRouteChange} text={text} />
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
