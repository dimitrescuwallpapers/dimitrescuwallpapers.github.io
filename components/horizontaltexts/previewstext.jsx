"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

const PreviewsText = () => {
  const previewsTextRef = useRef(null);

  useGSAP(() => {
      gsap.to(previewsTextRef.current, {
        x: "-184%",
        scrollTrigger: {
          trigger: ".previewsText",
          start: "top 100%",
          end: "top -150%",
          scrub: 2,
        },
      });
    });

  return (
    <div className="previewsText">
      <h1 ref={previewsTextRef}>Previews</h1>
    </div>
  );
};

export default PreviewsText;
