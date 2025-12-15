"use client";

import { useRef, useEffect, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useScrollLock } from "@/hooks/useScrollLock";
import { useLegacyPreloader } from "./LegacyPreloaderContext";

gsap.registerPlugin(ScrollTrigger);

const Preloader = ({ images = [] }) => {
  const {
    isNavigating,
    isLoadingImages,
    endNavigation,
    updateProgress,
    completeLoading,
  } = useLegacyPreloader();

  // Track all timeout IDs for proper cleanup
  const timeoutRefs = useRef({});
  const loadHandlerRef = useRef(null);
  const hasInitializedRef = useRef(false);

  // Prevent scrolling while preloader is active
  useScrollLock(isNavigating || isLoadingImages);

  // function to add timeout with tracking
  const addTimeout = useCallback((key, callback, delay) => {
    // Clear existing timeout if any
    if (timeoutRefs.current[key]) {
      clearTimeout(timeoutRefs.current[key]);
    }
    timeoutRefs.current[key] = setTimeout(callback, delay);
  }, []);

  // function to clear all timeouts
  const clearAllTimeouts = useCallback(() => {
    Object.values(timeoutRefs.current).forEach((timeoutId) => {
      clearTimeout(timeoutId);
    });
    timeoutRefs.current = {};
  }, []);

  const handleHidePreloader = useCallback(() => {
    const preloaderElement = document.getElementById("preloader");

    if (preloaderElement) {
      // Clear any existing timeouts before starting new sequence
      clearAllTimeouts();

      // Add "loaded" class after 200ms
      addTimeout(
        "addLoaded",
        () => {
          preloaderElement.classList.add("loaded");
        },
        200
      );

      // Add "start-animations" class after 700ms
      addTimeout(
        "startAnimations",
        () => {
          preloaderElement.classList.add("start-animations");

          // Complete loading after additional 600ms (total 1300ms from trigger)
          addTimeout(
            "complete",
            () => {
              completeLoading();
              document.body.classList.remove("preloader-active");
              ScrollTrigger.refresh();
            },
            600
          );
        },
        700
      );
    }
  }, [addTimeout, clearAllTimeouts, completeLoading]);

  const checkPageComplete = useCallback(() => {
    if (document.readyState === "complete") {
      handleHidePreloader();
    } else {
      // Create stable handler reference
      const loadHandler = () => {
        handleHidePreloader();
      };
      loadHandlerRef.current = loadHandler;
      window.addEventListener("load", loadHandler);
    }
  }, [handleHidePreloader]);

  // Start preloader on mount (either from navigation or direct access)
  useEffect(() => {
    // Only initialize once to prevent repeated calls
    if (hasInitializedRef.current) {
      return;
    }
    hasInitializedRef.current = true;

    // Always call endNavigation to start image loading
    // If isNavigating is true, this transitions from navigation to loading
    // If isNavigating is false, this starts loading on direct access
    endNavigation();
  }, [endNavigation]);

  useEffect(() => {
    // Wait for navigation to complete before loading images
    if (isNavigating) {
      return;
    }

    // Only load images if we're in the loading phase
    if (!isLoadingImages) {
      return;
    }

    // Normal loading mode - load images and show progress
    if (images.length === 0) {
      checkPageComplete();
      return;
    }

    let loadedCount = 0;
    const handleImageLoad = () => {
      loadedCount += 1;
      const percentage = Math.round((loadedCount / images.length) * 100);
      updateProgress(percentage);
    };

    const imagePromises = images.map((src) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.src = src;

        img.onload = () => {
          handleImageLoad();
          resolve();
        };

        img.onerror = () => {
          handleImageLoad();
          resolve();
        };
      });
    });

    Promise.all(imagePromises).then(() => {
      checkPageComplete();
    });

    // Cleanup function
    return () => {
      // Clear all timeouts
      clearAllTimeouts();
      // Remove load event listener if it was added
      if (loadHandlerRef.current) {
        window.removeEventListener("load", loadHandlerRef.current);
        loadHandlerRef.current = null;
      }
    };
  }, [
    images,
    isNavigating,
    isLoadingImages,
    updateProgress,
    checkPageComplete,
    clearAllTimeouts,
  ]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearAllTimeouts();
      if (loadHandlerRef.current) {
        window.removeEventListener("load", loadHandlerRef.current);
        loadHandlerRef.current = null;
      }
    };
  }, [clearAllTimeouts]);

  // This component now only manages image loading logic
  // NavigationPreloader handles the actual rendering
  return null;
};

export default Preloader;
