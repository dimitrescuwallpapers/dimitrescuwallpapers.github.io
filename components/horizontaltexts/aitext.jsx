"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

const AiText = () => {
  const aiTextRef = useRef(null);

  useGSAP(() => {
      gsap.to(aiTextRef.current, {
        x: "157%",
        scrollTrigger: {
          trigger: ".aiText",
          start: "top 100%",
          end: "top -150%",
          scrub: 2,
        },
      });
    });

  return (
    <div className="aiText">
      <h1 ref={aiTextRef}>Ai Characters</h1>
    </div>
  );
};

export default AiText;
