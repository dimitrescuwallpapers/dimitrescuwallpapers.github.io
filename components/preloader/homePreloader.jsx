"use client";

import "./style.css";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { slideUp } from "./anim";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import Logo from "@/img/Logo-HighRes.png";
import { useScrollLock } from "@/hooks/useScrollLock";

export default function Index() {
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  // Prevent scrolling while preloader is active
  useScrollLock();

  useEffect(() => {
    setDimension({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  const initialPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${
    dimension.height
  } Q${dimension.width / 2} ${dimension.height + 300} 0 ${
    dimension.height
  }  L0 0`;
  const targetPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${
    dimension.height
  } Q${dimension.width / 2} ${dimension.height} 0 ${dimension.height}  L0 0`;

  const curve = {
    initial: {
      d: initialPath,
      transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
    },
    exit: {
      d: targetPath,
      transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.3 },
    },
  };

  return (
    <motion.div
      variants={slideUp}
      initial="initial"
      exit="exit"
      className="introduction"
    >
      {dimension.width > 0 && (
        <>
          <MaskText />
          <svg>
            <motion.path
              variants={curve}
              initial="initial"
              exit="exit"
            ></motion.path>
          </svg>
        </>
      )}
    </motion.div>
  );
}

function MaskText() {
  const dimitrescuTextRef = useRef(null);
  const wallpapersTextRef = useRef(null);
  const logoRef = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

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

    return () => mm.revert();
  });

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
