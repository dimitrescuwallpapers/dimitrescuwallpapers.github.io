"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import HomePreloader from "./homePreloader";

export default function RouteTransition({
  children,
  isRouteChange = false,
  text,
}) {
  const [isLoading, setIsLoading] = useState(isRouteChange);

  useEffect(() => {
    if (isRouteChange) {
      // Trigger content animation after preloader starts exiting
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [isRouteChange]);

  const contentAnim = {
    initial: { y: isRouteChange ? 200 : 0, opacity: isRouteChange ? 0 : 1 },
    animate: {
      y: 0,
      opacity: 1,
      transition: { duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.1 },
    },
  };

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
