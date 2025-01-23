"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
gsap.registerPlugin(ScrollTrigger);

const PreviewsText = () => {
  const previewsTextRef = useRef(null);

  useEffect(() => {
    const animationContext = gsap.context(() => {
      gsap.to(previewsTextRef.current, {
        x: "-184%",
        scrollTrigger: {
          trigger: ".previewsText",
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
    <div className="previewsText">
      <h1 ref={previewsTextRef}>Previews</h1>
    </div>
  );
};

export default PreviewsText;
