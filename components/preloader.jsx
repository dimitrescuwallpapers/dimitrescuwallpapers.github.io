"use client";

import { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useScrollLock } from "@/hooks/useScrollLock";

gsap.registerPlugin(ScrollTrigger);

const Preloader = ({ images = [] }) => {
  const [isPreloaderVisible, setPreloaderVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showPercentage, setShowPercentage] = useState(true);
  const preloaderRef = useRef(null);

  // Prevent scrolling while preloader is active
  useScrollLock(isPreloaderVisible);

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
          document.body.classList.remove("preloader-active");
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
    document.body.classList.add("preloader-active");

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
          updateProgress();
          resolve();
        };

        img.onerror = () => {
          updateProgress();
          resolve();
        };
      });
    });

    Promise.all(imagePromises).then(() => {
      checkPageComplete();
    });

    return () => {
      window.removeEventListener("load", handleHidePreloader);
      document.body.classList.remove("preloader-active");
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
