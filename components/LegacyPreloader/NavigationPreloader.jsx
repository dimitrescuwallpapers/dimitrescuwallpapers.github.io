"use client";

import { useEffect, useRef, useState } from "react";
import { useLegacyPreloader } from "./LegacyPreloaderContext";

/**
 * NavigationPreloader - Global preloader that shows during navigation
 * This component displays the preloader at 0% when navigation starts
 * and hides when the new page takes over with its own preloader
 */
const NavigationPreloader = () => {
  const [showPreloader, setShowPreloader] = useState(false);
  const { isNavigating, isLoadingImages, progress } = useLegacyPreloader();
  const preloaderRef = useRef(null);

  // Show preloader when navigating OR loading images
  const shouldShow = isNavigating || isLoadingImages;

  useEffect(() => {
    if (shouldShow) {
      // Show preloader immediately
      setShowPreloader(true);

      // Add preloader-active class to body
      if (!document.body.classList.contains("preloader-active")) {
        document.body.classList.add("preloader-active");
      }
    } else if (showPreloader) {
      // Only hide when both navigation and loading are complete
      const hideTimeout = setTimeout(() => {
        setShowPreloader(false);
        // Remove preloader-active class to restore scrolling
        document.body.classList.remove("preloader-active");
      }, 50);

      return () => clearTimeout(hideTimeout);
    }
  }, [shouldShow, showPreloader]);

  // Don't render anything if not showing
  if (!showPreloader) {
    return null;
  }

  return (
    <div
      id="preloader"
      className={isNavigating ? "navigating" : ""}
      ref={preloaderRef}
    >
      <div className="line">
        <div className="preloader-left"></div>
        <div className="preloader-right"></div>
      </div>
      <h1 className="preloader-percent">{progress}%</h1>
    </div>
  );
};

export default NavigationPreloader;
