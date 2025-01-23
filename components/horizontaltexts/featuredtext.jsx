"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
gsap.registerPlugin(ScrollTrigger);

const FeaturedText = () => {
  const featuredtextRef = useRef(null);

  useEffect(() => {
    const animationContext = gsap.context(() => {
      gsap.to(featuredtextRef.current, {
        x: "157%",
        scrollTrigger: {
          trigger: ".featuredText",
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
    <div className="featuredText">
      <h1 ref={featuredtextRef}>Featured Photos</h1>
    </div>
  );
};

export default FeaturedText;
