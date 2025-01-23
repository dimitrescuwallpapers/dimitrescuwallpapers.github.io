"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
gsap.registerPlugin(ScrollTrigger);

const CastleText = () => {
  const castletextRef = useRef(null);

  useEffect(() => {
    const animationContext = gsap.context(() => {
      gsap.to(castletextRef.current, {
        x: "-150%",
        scrollTrigger: {
          trigger: ".castleText",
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
    <div className="castleText">
      <h1 ref={castletextRef}>Castle Dimitrescu</h1>
    </div>
  );
};

export default CastleText;
