"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

const ModsText = () => {
  const modstextRef = useRef(null);

  useGSAP(() => {
      gsap.to(modstextRef.current, {
        x: "231%",
        scrollTrigger: {
          trigger: ".modsText",
          start: "top 100%",
          end: "top -150%",
          scrub: 2,
        },
      });
    });

  return (
    <div className="modsText">
      <h1 ref={modstextRef}>My Mods</h1>
    </div>
  );
};

export default ModsText;
