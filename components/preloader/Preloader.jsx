"use client";

import "./style.css";
import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { slideUpFromBottom, slideUp } from "./anim";
import { useScrollLock } from "@/hooks/useScrollLock";
import PreloaderText from "./PreloaderText";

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
  contentReadyCallbackRef,
}) {
  const [dimension, setDimension] = useState({ width: 0, height: 0 });
  const [animationState, setAnimationState] = useState("initial");
  const [shouldLock, setShouldLock] = useState(false);
  const [contentReady, setContentReady] = useState(false);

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

  useEffect(() => {
    if (contentReadyCallbackRef) {
      contentReadyCallbackRef.current = () => setContentReady(true);
    }
  }, [contentReadyCallbackRef]);

  // Modified animation trigger - wait for content to be ready
  useEffect(() => {
    // Animate text in immediately
    setAnimationState("animate");
  }, []);

  // Trigger exit immediately when content is ready
  useEffect(() => {
    if (contentReady) {
      setAnimationState("exit");

      // Unmount after exit animation completes (only for route changes)
      // Exit animation: 0.8s duration + 0.3s delay = 1.1s total
      if (isRouteChange) {
        const unmountTimer = setTimeout(() => {
          setAnimationState("complete");
        }, 1100);

        return () => {
          clearTimeout(unmountTimer);
        };
      }
    }
  }, [contentReady, isRouteChange]);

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
            isDirectAccess={isDirectAccess}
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
