"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
gsap.registerPlugin(ScrollTrigger);

const StoriesText = () => {
  const storiesTextRef = useRef(null);

  useEffect(() => {
    const animationContext = gsap.context(() => {
      gsap.to(storiesTextRef.current, {
        x: "-231%",
        scrollTrigger: {
          trigger: ".storiesText",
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
    <div className="storiesText">
      <h1 ref={storiesTextRef}>Stories</h1>
    </div>
  );
};

export default StoriesText;
