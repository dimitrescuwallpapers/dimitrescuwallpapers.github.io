"use client";

import styles from "./style.module.css";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { slideUp } from "./anim";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
gsap.registerPlugin(useGSAP);
import Image from "next/image";
import Logo from "@/img/Logo-HighRes.png";

export default function Index() {
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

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
      className={styles.introduction}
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
  const dimitrescuRef = useRef(null);
  const wallpapersRef = useRef(null);
  const logoRef = useRef(null);
  const [dimitrescuInView, setDimitrescuInView] = useState(false);
  const [wallpapersInView, setWallpapersInView] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDimitrescuInView(true);
      setWallpapersInView(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const dimitrescuAnimation = {
    initial: { y: "170%", x: "25%" },
    enter: {
      y: "0%",
      x: "25%",
      transition: {
        duration: 0.75,
        ease: [0.33, 1, 0.68, 1],
      },
    },
  };

  const wallpapersAnimation = {
    initial: { y: "170%", x: "45%" },
    enter: {
      y: "0%",
      x: "45%",
      transition: {
        duration: 0.75,
        ease: [0.33, 1, 0.68, 1],
      },
    },
  };

  useGSAP(() => {
    gsap.from(logoRef.current, {
      x: "-480%",
      duration: 2,
      rotate: 360,
      ease: "power2.out",
      transformOrigin: "center center",
    });
  });

  return (
    <div className={styles.body}>
      <div ref={logoRef} className={styles.logoContainer}>
        <Image
          src={Logo}
          alt="Dimitrescu Logo"
          fill
          priority
          className={styles.logoImage}
        />
      </div>
      <div ref={dimitrescuRef} className={styles.lineMask}>
        <motion.p
          variants={dimitrescuAnimation}
          initial="initial"
          animate={dimitrescuInView ? "enter" : "initial"}
          className="preloaderText"
        >
          Dimitrescu
        </motion.p>
      </div>
      <div ref={wallpapersRef} className={styles.lineMask}>
        <motion.p
          variants={wallpapersAnimation}
          initial="initial"
          animate={wallpapersInView ? "enter" : "initial"}
          className="preloaderText"
        >
          Wallpapers
        </motion.p>
      </div>
    </div>
  );
}
