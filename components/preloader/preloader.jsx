"use client";

import "./style.css";
import { useEffect, useState, useRef, useMemo } from "react";
import { motion } from "framer-motion";
import { slideUpFromBottom, slideUpFromBottomHomepage } from "./anim";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import Logo from "@/img/Logo-HighRes.webp";
import { useScrollLock } from "@/hooks/useScrollLock";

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

export default function Index({ isRouteChange = false, text }) {
  const [dimension, setDimension] = useState({ width: 0, height: 0 });
  const [animationState, setAnimationState] = useState("initial");

  // Only prevent scrolling while preloader is actually visible
  const shouldLockScroll = animationState !== "complete";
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
      } L${width} ${OFFSET} Q${width / 2} ${OFFSET - 230} 0 ${OFFSET} L0 ${
        height + OFFSET
      }`,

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

  const slideVariant = isRouteChange
    ? slideUpFromBottom
    : slideUpFromBottomHomepage;

  // Don't render if animation is complete for route changes
  if (isRouteChange && animationState === "complete") {
    return null;
  }

  return (
    <motion.div
      variants={slideVariant}
      initial="initial"
      animate={animationState}
      exit="exit"
      className="introduction"
    >
      {dimension.width > 0 && (
        <>
          <MaskText isRouteChange={isRouteChange} text={text} />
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

function MaskText({ isRouteChange = false, text }) {
  const dimitrescuTextRef = useRef(null);
  const wallpapersTextRef = useRef(null);
  const routeChangedTextRef = useRef(null);
  const logoRef = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    if (isRouteChange) {
      // Same mask animation as Dimitrescu Wallpapers text
      mm.add("(min-width: 991px)", () => {
        if (routeChangedTextRef.current) {
          gsap.fromTo(
            routeChangedTextRef.current,
            { y: "170%", x: "0%" },
            {
              y: "0%",
              x: "0%",
              duration: 0.75,
              ease: [0.33, 1, 0.68, 1],
              delay: 0.5,
            }
          );
        }
      });

      // Mobile
      mm.add("(max-width: 1000px)", () => {
        if (routeChangedTextRef.current) {
          gsap.set(routeChangedTextRef.current, { y: "170%", x: "0%" });
          gsap.fromTo(
            routeChangedTextRef.current,
            { y: "170%", x: "0%" },
            {
              y: "0%",
              x: "0%",
              duration: 0.75,
              ease: [0.33, 1, 0.68, 1],
              delay: 0.5,
            }
          );
        }
      });
    } else {
      // Original animations for initial load
      mm.add("(min-width: 991px)", () => {
        gsap.from(logoRef.current, {
          x: "-480%",
          duration: 2,
          rotate: 360,
          ease: "power2.out",
          transformOrigin: "center center",
        });

        if (dimitrescuTextRef.current) {
          gsap.fromTo(
            dimitrescuTextRef.current,
            { y: "170%", x: "25%" },
            {
              y: "0%",
              x: "25%",
              duration: 0.75,
              ease: [0.33, 1, 0.68, 1],
              delay: 0.7,
            }
          );
        }

        if (wallpapersTextRef.current) {
          gsap.fromTo(
            wallpapersTextRef.current,
            { y: "170%", x: "45%" },
            {
              y: "0%",
              x: "45%",
              duration: 0.75,
              ease: [0.33, 1, 0.68, 1],
              delay: 0.7,
            }
          );
        }
      });

      // Mobile animations
      mm.add("(max-width: 1000px)", () => {
        gsap.from(logoRef.current, {
          delay: 1,
          scale: 0,
          rotate: -360,
          duration: 1.2,
          ease: "power2.out",
          transformOrigin: "center center",
        });

        if (dimitrescuTextRef.current) {
          gsap.set(dimitrescuTextRef.current, { y: "170%", x: "0%" });
          gsap.fromTo(
            dimitrescuTextRef.current,
            { y: "170%", x: "0%" },
            {
              y: "0%",
              x: "0%",
              duration: 0.75,
              ease: [0.33, 1, 0.68, 1],
              delay: 1,
            }
          );
        }

        if (wallpapersTextRef.current) {
          gsap.set(wallpapersTextRef.current, { y: "170%", x: "0%" });
          gsap.fromTo(
            wallpapersTextRef.current,
            { y: "170%", x: "0%" },
            {
              y: "0%",
              x: "0%",
              duration: 0.75,
              ease: [0.33, 1, 0.68, 1],
              delay: 1,
            }
          );
        }
      });
    }

    return () => mm.revert();
  }, [isRouteChange]);

  if (isRouteChange) {
    return (
      <div className="body">
        <div className="text-container">
          <div className="lineMask">
            <p ref={routeChangedTextRef} className="preloaderText">
              {text}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="body">
      <div ref={logoRef} className="logoContainer">
        <Image
          src={Logo}
          alt="Dimitrescu Logo"
          fill
          priority
          className="logoImage"
        />
      </div>

      <div className="text-container">
        <div className="lineMask">
          <p ref={dimitrescuTextRef} className="preloaderText">
            Dimitrescu
          </p>
        </div>

        <div className="lineMask">
          <p ref={wallpapersTextRef} className="preloaderText">
            Wallpapers
          </p>
        </div>
      </div>
    </div>
  );
}
