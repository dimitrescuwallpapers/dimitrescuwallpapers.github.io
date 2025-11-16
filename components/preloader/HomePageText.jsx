"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import Logo from "@/img/Logo-HighRes.webp";

export default function HomePageText({ isRouteChange = false, text }) {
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
