"use client";

import React, { useState, useRef, useEffect } from "react";

const Preloader = ({ images = [] }) => {
  const [isPreloaderVisible, setPreloaderVisible] = useState(true);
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

    const imagePromises = images.map((src, index) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.src = src;
        img.onload = () => {
          console.log(`Image ${index + 1} loaded`);
          resolve();
        };
        img.onerror = () => {
          console.log(`Image ${index + 1} failed to load`);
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
  }, [images, checkPageComplete]);

  return (
    <>
      {isPreloaderVisible && (
        <div id="preloader" ref={preloaderRef}>
          <div className="line">
            <div className="preloader-left"></div>
            <div className="preloader-right"></div>
          </div>
        </div>
      )}
    </>
  );
};

export default Preloader;