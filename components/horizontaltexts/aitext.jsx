"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
gsap.registerPlugin(ScrollTrigger);

const AiText = () => {
  const aiTextRef = useRef(null);

  useEffect(() => {
    const animationContext = gsap.context(() => {
      gsap.to(aiTextRef.current, {
        x: "157%",
        scrollTrigger: {
          trigger: ".aiText",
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
    <div className="aiText">
      <h1 ref={aiTextRef}>Ai Characters</h1>
    </div>
  );
};

export default AiText;
