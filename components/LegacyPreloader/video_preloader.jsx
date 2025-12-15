"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useLegacyPreloader } from "./LegacyPreloaderContext";

const VideoPreloader = () => {
  const [videosLoaded, setVideosLoaded] = useState(0);
  const [videoCount, setVideoCount] = useState(0);

  // Track all timeout IDs for proper cleanup
  const timeoutRefs = useRef({});
  const eventHandlerRef = useRef(null);
  const hasInitializedRef = useRef(false);

  // Get context functions to properly end navigation state
  const { isNavigating, endNavigation, updateProgress, completeLoading } =
    useLegacyPreloader();

  // Helper to add timeout with tracking
  const addTimeout = useCallback((key, callback, delay) => {
    // Clear existing timeout if any
    if (timeoutRefs.current[key]) {
      clearTimeout(timeoutRefs.current[key]);
    }
    timeoutRefs.current[key] = setTimeout(callback, delay);
  }, []);

  // Helper to clear all timeouts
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

          // Hide preloader after additional 600ms (total 1300ms from trigger)
          addTimeout(
            "complete",
            () => {
              // Complete loading to clear navigation state and hide preloader
              completeLoading();
            },
            600
          );
        },
        700
      );
    }
  }, [addTimeout, clearAllTimeouts, completeLoading]);

  const handleVideoThumbnailLoaded = useCallback(() => {
    setVideosLoaded((prev) => {
      const newCount = prev + 1;
      return newCount;
    });
  }, []);

  // Start preloader on mount (either from navigation or direct access)
  useEffect(() => {
    // Only initialize once to prevent repeated calls
    if (hasInitializedRef.current) {
      return;
    }
    hasInitializedRef.current = true;

    // Always call endNavigation to start video loading
    // If isNavigating is true, this transitions from navigation to loading
    // If isNavigating is false, this starts loading on direct access
    endNavigation();
  }, [endNavigation]);

  useEffect(() => {
    const videoElements = document.querySelectorAll(".model-viewer");
    const totalVideos = videoElements.length;
    setVideoCount(totalVideos);

    // Create stable event handler reference
    eventHandlerRef.current = handleVideoThumbnailLoaded;
    window.addEventListener("videoThumbnailLoaded", handleVideoThumbnailLoaded);

    return () => {
      // Cleanup event listener
      if (eventHandlerRef.current) {
        window.removeEventListener(
          "videoThumbnailLoaded",
          eventHandlerRef.current
        );
        eventHandlerRef.current = null;
      }
    };
  }, [handleVideoThumbnailLoaded]);

  // Update progress percentage as videos load
  useEffect(() => {
    if (videoCount > 0) {
      const percentage = Math.round((videosLoaded / videoCount) * 100);
      updateProgress(percentage);

      // When all videos are loaded, hide the preloader
      if (videosLoaded === videoCount) {
        handleHidePreloader();
      }
    }
  }, [videosLoaded, videoCount, updateProgress, handleHidePreloader]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearAllTimeouts();
      if (eventHandlerRef.current) {
        window.removeEventListener(
          "videoThumbnailLoaded",
          eventHandlerRef.current
        );
        eventHandlerRef.current = null;
      }
    };
  }, [clearAllTimeouts]);

  // VideoPreloader doesn't render anything - NavigationPreloader handles the UI
  // This component only manages the video loading logic
  return null;
};

export default VideoPreloader;
