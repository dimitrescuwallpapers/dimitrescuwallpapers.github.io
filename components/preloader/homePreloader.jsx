"use client";

import "./style.css";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { slideUpFromBottom } from "./anim";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import Logo from "@/img/Logo-HighRes.webp";
import { useScrollLock } from "@/hooks/useScrollLock";

export default function Index({ isRouteChange = false, text }) {
  const [dimension, setDimension] = useState({ width: 0, height: 0 });
  const [animationState, setAnimationState] = useState("initial");

  // Prevent scrolling while preloader is active
  useScrollLock();

  useEffect(() => {
    setDimension({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  // Auto-trigger exit animation for both initial load and route changes
  useEffect(() => {
    // Go to animate state immediately
    const animateTimer = setTimeout(() => {
      setAnimationState("animate");
    }, 100);

    // After showing the text, trigger exit
    const exitTimer = setTimeout(() => {
      setAnimationState("exit");
    }, 1800);

    // Unmount after exit animation completes (only for route changes)
    if (isRouteChange) {
      const unmountTimer = setTimeout(() => {
        setAnimationState("complete");
      }, 3400); // Exit animation duration + delay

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

  // Default paths (bottom downward) - adjusted for SVG offset of 500px upward
  const initialPath = `M0 500 L${dimension.width} 500 L${dimension.width} ${
    dimension.height + 500
  } Q${dimension.width / 2} ${dimension.height + 800} 0 ${
    dimension.height + 500
  }  L0 500`;

  const targetPath = `M0 500 L${dimension.width} 500 L${dimension.width} ${
    dimension.height + 500
  } Q${dimension.width / 2} ${dimension.height + 500} 0 ${
    dimension.height + 500
  }  L0 500`;

  // ⬆️ Top upward curve - adjusted for SVG offset of 500px upward
  const initialPathTop = `M0 ${dimension.height + 500} L${dimension.width} ${
    dimension.height + 500
  } L${dimension.width} 500 Q${dimension.width / 2} 270 0 500 L0 ${
    dimension.height + 500
  }`;

  const targetPathTop = `M0 ${dimension.height + 500} L${dimension.width} ${
    dimension.height + 500
  } L${dimension.width} 500 Q${dimension.width / 2} 500 0 500 L0 ${
    dimension.height + 500
  }`;

  // Motion variants
  const curveBottom = {
    initial: {
      d: initialPath,
      transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
    },
    animate: {
      d: initialPath, // Keep curved during animate phase (route changes)
      transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
    },
    exit: {
      d: targetPath,
      transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.3 },
    },
  };

  const curveTop = {
    initial: {
      d: initialPathTop,
      transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
    },
    animate: {
      d: initialPathTop, // Keep curved during animate phase
      transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
    },
    exit: {
      d: targetPathTop,
      transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.3 },
    },
  };

  // Use slideUpFromBottom for both initial load and route changes
  const slideVariant = slideUpFromBottom;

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
              variants={curveTop}
              initial="initial"
              animate={
                animationState === "exit"
                  ? "exit"
                  : animationState === "animate"
                  ? "animate"
                  : undefined
              }
              exit="exit"
            ></motion.path>

            {/* Bottom downward curve */}
            <motion.path
              variants={curveBottom}
              initial="initial"
              animate={
                animationState === "exit"
                  ? "exit"
                  : animationState === "animate"
                  ? "animate"
                  : undefined
              }
              exit="exit"
            ></motion.path>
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
              delay: 0.5,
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
              delay: 0.55,
            }
          );
        }
      });

      // Mobile
      mm.add("(max-width: 1000px)", () => {
        gsap.from(logoRef.current, {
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
              delay: 0.5,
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
              delay: 0.6,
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
