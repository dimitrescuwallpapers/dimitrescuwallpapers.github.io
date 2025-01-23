"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

const CastleText = () => {
  const castletextRef = useRef(null);

  useGSAP(() => {
      gsap.to(castletextRef.current, {
        x: "-150%",
        scrollTrigger: {
          trigger: ".castleText",
          start: "top 100%",
          end: "top -150%",
          scrub: 2,
        },
      });
    });

  return (
    <div className="castleText">
      <h1 ref={castletextRef}>Castle Dimitrescu</h1>
    </div>
  );
};

export default CastleText;
