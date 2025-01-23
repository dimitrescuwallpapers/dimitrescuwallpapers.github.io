"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

const StoriesText = () => {
  const storiesTextRef = useRef(null);

  useGSAP(() => {
      gsap.to(storiesTextRef.current, {
        x: "-231%",
        scrollTrigger: {
          trigger: ".storiesText",
          start: "top 100%",
          end: "top -150%",
          scrub: 2,
        },
      });
    });

  return (
    <div className="storiesText">
      <h1 ref={storiesTextRef}>Stories</h1>
    </div>
  );
};

export default StoriesText;
