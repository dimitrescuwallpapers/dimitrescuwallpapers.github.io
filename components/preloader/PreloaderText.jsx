"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import Logo from "@/img/Logo-HighRes.webp";

export default function PreloaderText({
  isRouteChange = false,
  text,
  text2,
  text3,
  isDirectAccess = false,
}) {
  const dimitrescuTextRef = useRef(null);
  const wallpapersTextRef = useRef(null);
  const routeChangedTextRef = useRef(null);
  const routeChangedTextRef2 = useRef(null);
  const routeChangedTextRef3 = useRef(null);
  const routeChangedTextRef4 = useRef(null);
  const routeChangedTextRef5 = useRef(null);
  const logoRef = useRef(null);
  const mobileRefs = useRef([]);

  // Detect if we're on mobile - initialize properly on first render
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth <= 1000;
    }
    return false;
  });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 1000);
    };

    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Split text by spaces on mobile, keep as is on desktop
  const splitText = (str) => {
    if (!str) return [];
    return isMobile ? str.split(" ").filter(Boolean) : [str];
  };

  // Build lines array for mobile (each word on its own line, with dots between text groups)
  const buildMobileLines = () => {
    if (!isMobile) return null;

    const lines = [];
    const textWords = splitText(text);
    const text2Words = splitText(text2);
    const text3Words = splitText(text3);

    // Add text words
    textWords.forEach((word) => lines.push({ type: "text", content: word }));

    // Add dot and text2 words if text2 exists
    if (text2Words.length > 0) {
      lines.push({ type: "dot", content: "." });
      text2Words.forEach((word) => lines.push({ type: "text", content: word }));
    }

    // Add dot and text3 words if text3 exists
    if (text3Words.length > 0) {
      lines.push({ type: "dot", content: "." });
      text3Words.forEach((word) => lines.push({ type: "text", content: word }));
    }

    return lines;
  };

  // Memoize mobile lines to prevent unnecessary re-renders
  const mobileLines = useMemo(
    () => buildMobileLines(),
    [isMobile, text, text2, text3]
  );

  // For desktop, use original logic
  const firstLine = !isMobile ? text || null : null;
  const dotLine = !isMobile && text2 ? "." : null;
  const secondLine = !isMobile ? text2 || null : null;
  const dotLine2 = !isMobile && text3 ? "." : null;
  const thirdLine = !isMobile ? text3 || null : null;

  // Initialize mobile refs array on first render only
  if (mobileRefs.current.length === 0) {
    mobileRefs.current = Array.from({ length: 20 }, () => ({ current: null }));
  }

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
        if (routeChangedTextRef2.current) {
          gsap.fromTo(
            routeChangedTextRef2.current,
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
        if (routeChangedTextRef3.current) {
          gsap.fromTo(
            routeChangedTextRef3.current,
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
        if (routeChangedTextRef4.current) {
          gsap.fromTo(
            routeChangedTextRef4.current,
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
        if (routeChangedTextRef5.current) {
          gsap.fromTo(
            routeChangedTextRef5.current,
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
        // Mobile refs - animate all mobile lines (one word per line)
        if (isMobile && mobileLines && mobileLines.length > 0) {
          // Set initial state for all mobile lines first
          mobileLines.forEach((line, index) => {
            const ref = mobileRefs.current[index];
            if (ref?.current) {
              gsap.set(ref.current, { y: "170%", x: "0%" });
            }
          });

          // Then animate them
          mobileLines.forEach((line, index) => {
            const ref = mobileRefs.current[index];
            if (ref?.current) {
              gsap.fromTo(
                ref.current,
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
          // Desktop refs (for when screen is mobile size but component hasn't updated yet)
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
          if (routeChangedTextRef2.current) {
            gsap.set(routeChangedTextRef2.current, { y: "170%", x: "0%" });
            gsap.fromTo(
              routeChangedTextRef2.current,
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
          if (routeChangedTextRef3.current) {
            gsap.set(routeChangedTextRef3.current, { y: "170%", x: "0%" });
            gsap.fromTo(
              routeChangedTextRef3.current,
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
          if (routeChangedTextRef4.current) {
            gsap.set(routeChangedTextRef4.current, { y: "170%", x: "0%" });
            gsap.fromTo(
              routeChangedTextRef4.current,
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
          if (routeChangedTextRef5.current) {
            gsap.set(routeChangedTextRef5.current, { y: "170%", x: "0%" });
            gsap.fromTo(
              routeChangedTextRef5.current,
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
          onComplete: () => {
            // Start repeating spin animation only when directly accessing the route
            if (isDirectAccess) {
              gsap.to(logoRef.current, {
                rotate: "+=360",
                duration: 1,
                ease: "power2.out",
                repeat: -1,
                repeatDelay: 0.8,
                transformOrigin: "center center",
              });
            }
          },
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
          onComplete: () => {
            // Start repeating spin animation only when directly accessing the route
            if (isDirectAccess) {
              gsap.to(logoRef.current, {
                rotate: "+=360",
                duration: 1,
                ease: "power2.out",
                repeat: -1,
                repeatDelay: 0.8,
                transformOrigin: "center center",
              });
            }
          },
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
  }, [isRouteChange, text, text2, text3, isDirectAccess]);

  if (isRouteChange) {
    // Mobile rendering - one word per line
    if (isMobile && mobileLines) {
      return (
        <div className="body">
          <div className="text-container">
            {mobileLines.map((line, index) => (
              <div
                key={index}
                className={`lineMask ${
                  line.type === "dot" ? "lineMask-dot" : ""
                }`}
              >
                <p ref={mobileRefs.current[index]} className="preloaderText">
                  {line.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Desktop rendering - original logic
    return (
      <div className="body">
        <div className="text-container">
          {firstLine && (
            <div className="lineMask">
              <p ref={routeChangedTextRef} className="preloaderText">
                {firstLine}
              </p>
            </div>
          )}
          {dotLine && (
            <div className="lineMask lineMask-dot">
              <p ref={routeChangedTextRef2} className="preloaderText">
                {dotLine}
              </p>
            </div>
          )}
          {secondLine && (
            <div className="lineMask">
              <p ref={routeChangedTextRef3} className="preloaderText">
                {secondLine}
              </p>
            </div>
          )}
          {dotLine2 && (
            <div className="lineMask lineMask-dot">
              <p ref={routeChangedTextRef4} className="preloaderText">
                {dotLine2}
              </p>
            </div>
          )}
          {thirdLine && (
            <div className="lineMask">
              <p ref={routeChangedTextRef5} className="preloaderText">
                {thirdLine}
              </p>
            </div>
          )}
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
