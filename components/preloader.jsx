"use client";

import React, { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Preloader = ({ images = [] }) => {
  const [isPreloaderVisible, setPreloaderVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showPercentage, setShowPercentage] = useState(true);
  const preloaderRef = useRef(null);

  const handleHidePreloader = () => {
    if (preloaderRef.current) {
      const preloaderElement = preloaderRef.current;

      const addLoadedClass = setTimeout(() => {
        preloaderElement.classList.add("loaded");
      }, 200);

      const startAnimations = setTimeout(() => {
        preloaderElement.classList.add("start-animations");
        setTimeout(() => {
          setPreloaderVisible(false);
          ScrollTrigger.refresh();
        }, 600);
      }, 700);

      return () => {
        clearTimeout(addLoadedClass);
        clearTimeout(startAnimations);
      };
    }
  };

  const checkPageComplete = () => {
    if (document.readyState === "complete") {
      handleHidePreloader();
    } else {
      window.addEventListener("load", () => {
        handleHidePreloader();
      });
    }
  };

  useEffect(() => {
    if (images.length === 0) {
      checkPageComplete();
      return;
    }

    let loadedCount = 0;
    const updateProgress = () => {
      loadedCount += 1;
      const percentage = Math.round((loadedCount / images.length) * 100);
      setProgress(percentage);

      if (percentage === 100) {
        setTimeout(() => {
          setShowPercentage(false);
        }, 300);
      }
    };

    const imagePromises = images.map((src) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.src = src;

        img.onload = () => {
          console.log(`Image loaded: ${src}`);
          updateProgress();
          resolve();
        };

        img.onerror = () => {
          console.log(`Failed to load image: ${src}`);
          updateProgress();
          resolve();
        };
      });
    });

    Promise.all(imagePromises).then(() => {
      console.log("All images loaded, starting animations");
      checkPageComplete();
    });

    return () => {
      window.removeEventListener("load", handleHidePreloader);
    };
  }, [images]);

  return (
    <>
      {isPreloaderVisible && (
        <div id="preloader" ref={preloaderRef}>
          <div className="line">
            <div className="preloader-left"></div>
            <div className="preloader-right"></div>
          </div>
          {showPercentage && images.length > 0 && (
            <h1 className="preloader-percent">{progress}%</h1>
          )}
        </div>
      )}
    </>
  );
};

export default Preloader;