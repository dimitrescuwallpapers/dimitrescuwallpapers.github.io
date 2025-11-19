"use client";

import "./style.css";
import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { slideUpFromBottom, slideUp } from "./anim";
import { useScrollLock } from "@/hooks/useScrollLock";
import PreloaderText from "./PreloaderText";

// Animation timing constants (in milliseconds)
const TIMING = {
  ANIMATE_DELAY: 100,
  EXIT_DELAY: 1800,
  UNMOUNT_DELAY: 3400,
};

// SVG configuration
const SVG_CONFIG = {
  OFFSET: 500,
  CURVE_DEPTH: 300,
};

export default function Index({
  isRouteChange = false,
  text,
  text2,
  text3,
  isDirectAccess = false,
}) {
  const [dimension, setDimension] = useState({ width: 0, height: 0 });
  const [animationState, setAnimationState] = useState("initial");
  const [shouldLock, setShouldLock] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShouldLock(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Only prevent scrolling while preloader is actually visible
  const shouldLockScroll = shouldLock && animationState !== "complete";
  useScrollLock(shouldLockScroll);

  useEffect(() => {
    setDimension({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  // Auto-trigger exit animation for both initial load and route changes
  useEffect(() => {
    const animateTimer = setTimeout(() => {
      setAnimationState("animate");
    }, TIMING.ANIMATE_DELAY);

    const exitTimer = setTimeout(() => {
      setAnimationState("exit");
    }, TIMING.EXIT_DELAY);

    // Unmount after exit animation completes (only for route changes)
    if (isRouteChange) {
      const unmountTimer = setTimeout(() => {
        setAnimationState("complete");
      }, TIMING.UNMOUNT_DELAY);

      return () => {
        clearTimeout(animateTimer);
        clearTimeout(exitTimer);
        clearTimeout(unmountTimer);
      };
    }

    return () => {
      clearTimeout(animateTimer);
      clearTimeout(exitTimer);
    };
  }, [isRouteChange]);

  // Memoize SVG path calculations for performance
  const paths = useMemo(() => {
    const { width, height } = dimension;
    const { OFFSET, CURVE_DEPTH } = SVG_CONFIG;

    return {
      // Bottom downward curve paths
      initialPath: `M0 ${OFFSET} L${width} ${OFFSET} L${width} ${
        height + OFFSET
      } Q${width / 2} ${height + OFFSET + CURVE_DEPTH} 0 ${
        height + OFFSET
      } L0 ${OFFSET}`,

      targetPath: `M0 ${OFFSET} L${width} ${OFFSET} L${width} ${
        height + OFFSET
      } Q${width / 2} ${height + OFFSET} 0 ${height + OFFSET} L0 ${OFFSET}`,

      // Top upward curve paths
      initialPathTop: `M0 ${height + OFFSET} L${width} ${
        height + OFFSET
      } L${width} ${OFFSET} Q${width / 2} ${
        OFFSET - CURVE_DEPTH
      } 0 ${OFFSET} L0 ${height + OFFSET}`,

      targetPathTop: `M0 ${height + OFFSET} L${width} ${
        height + OFFSET
      } L${width} ${OFFSET} Q${width / 2} ${OFFSET} 0 ${OFFSET} L0 ${
        height + OFFSET
      }`,
    };
  }, [dimension]);

  // Memoize curve animation variants for performance
  const curveVariants = useMemo(() => {
    const ease = [0.76, 0, 0.24, 1];

    return {
      curveBottom: {
        initial: {
          d: paths.initialPath,
          transition: { duration: 0.7, ease },
        },
        animate: {
          d: paths.initialPath,
          transition: { duration: 0.7, ease },
        },
        exit: {
          d: paths.targetPath,
          transition: { duration: 0.7, ease, delay: 0.3 },
        },
      },
      curveTop: {
        initial: {
          d: paths.initialPathTop,
          transition: { duration: 0.7, ease },
        },
        animate: {
          d: paths.initialPathTop,
          transition: { duration: 0.7, ease },
        },
        exit: {
          d: paths.targetPathTop,
          transition: { duration: 0.7, ease, delay: 0.3 },
        },
      },
    };
  }, [paths]);

  // Don't render if animation is complete for route changes
  if (isRouteChange && animationState === "complete") {
    return null;
  }

  // Use slideUp for direct access, slideUpFromBottom for navigation
  const animationVariant = isDirectAccess ? slideUp : slideUpFromBottom;

  return (
    <motion.div
      variants={animationVariant}
      initial="initial"
      animate={animationState}
      exit="exit"
      className="introduction"
    >
      {dimension.width > 0 && (
        <>
          <PreloaderText
            isRouteChange={isRouteChange}
            text={text}
            text2={text2}
            text3={text3}
          />
          <svg>
            {/* Top upward curve */}
            <motion.path
              variants={curveVariants.curveTop}
              initial="initial"
              animate={
                animationState === "animate"
                  ? "animate"
                  : animationState === "exit"
                  ? "exit"
                  : undefined
              }
              exit="exit"
            />

            {/* Bottom downward curve */}
            <motion.path
              variants={curveVariants.curveBottom}
              initial="initial"
              animate={
                animationState === "animate"
                  ? "animate"
                  : animationState === "exit"
                  ? "exit"
                  : undefined
              }
              exit="exit"
            />
          </svg>
        </>
      )}
    </motion.div>
  );
}
