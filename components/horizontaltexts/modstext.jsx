"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
gsap.registerPlugin(ScrollTrigger);

const ModsText = () => {
  const modstextRef = useRef(null);

  useEffect(() => {
    const animationContext = gsap.context(() => {
      gsap.to(modstextRef.current, {
        x: "231%",
        scrollTrigger: {
          trigger: ".modsText",
          markers: true,
          start: "top 0%",
          end: "top -150%",
          scrub: 2,
          pin: true,
        },
      });
    });

    return () => {
      animationContext.revert();
      ScrollTrigger.clearScrollMemory();
    };
  }, []);

  return (
    <div className="modsText">
      <h1 ref={modstextRef}>My Mods</h1>
    </div>
  );
};

export default ModsText;
