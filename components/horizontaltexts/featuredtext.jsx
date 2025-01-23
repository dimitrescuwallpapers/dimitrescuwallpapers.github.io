"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

const FeaturedText = () => {
  const featuredtextRef = useRef(null);

  useGSAP(() => {
      gsap.to(featuredtextRef.current, {
        x: "190%",
        scrollTrigger: {
          trigger: ".featuredText",
          start: "top 100%",
          end: "top -150%",
          scrub: 2,
        },
      });
    });

  return (
    <div className="featuredText">
      <h1 ref={featuredtextRef}>Featured Photos</h1>
    </div>
  );
};

export default FeaturedText;
