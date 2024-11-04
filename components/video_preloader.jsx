"use client";

import React, { useState, useRef, useEffect } from "react";

const VideoPreloader = () => {
  const [isPreloaderVisible, setPreloaderVisible] = useState(true);
  const preloaderRef = useRef(null);
  const [videosLoaded, setVideosLoaded] = useState(0);
  const [videoCount, setVideoCount] = useState(0);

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

  const handleVideoThumbnailLoaded = () => {
    setVideosLoaded((prev) => {
      const newCount = prev + 1;
      console.log(`Video thumbnails loaded: ${newCount}/${videoCount}`);
      return newCount;
    });
  };

  useEffect(() => {
    const videoElements = document.querySelectorAll(".model-viewer");
    const totalVideos = videoElements.length;
    setVideoCount(totalVideos);

    console.log(`Total videos on the page: ${totalVideos}`);

    window.addEventListener("videoThumbnailLoaded", handleVideoThumbnailLoaded);

    return () => {
      window.removeEventListener(
        "videoThumbnailLoaded",
        handleVideoThumbnailLoaded
      );
    };
  }, []);

  useEffect(() => {
    if (videosLoaded === videoCount && videoCount > 0) {
      console.log("All videos loaded");
      handleHidePreloader();
    }
  }, [videosLoaded, videoCount]);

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

export default VideoPreloader;