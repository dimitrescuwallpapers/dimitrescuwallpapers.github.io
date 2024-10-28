"use client";

import { useEffect } from "react";

const ModsPreview = () => {
  const videoId = "CsSbENFf1pQ";

  useEffect(() => {
    const initializeYouTubePlayer = () => {
      if (window.YT && window.YT.Player) {
        new YT.Player("video1", {
          videoId: videoId,
          playerVars: {
            rel: 0,
            width: 1230,
            height: 691,
          },
          events: {
            onReady: (event) => {
              event.target.setPlaybackQuality("hd1080");
            },
          },
        });
      } else {
        console.error("YouTube API not loaded.");
      }
    };

    const loadYouTubeAPI = () => {
      const scriptTag = document.createElement("script");
      scriptTag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName("script")[0];
      firstScriptTag.parentNode.insertBefore(scriptTag, firstScriptTag);

      window.onYouTubeIframeAPIReady = initializeYouTubePlayer;
    };

    loadYouTubeAPI();

    window.addEventListener("refreshVideo", initializeYouTubePlayer);

    return () => {
      window.removeEventListener("refreshVideo", initializeYouTubePlayer);
    };
  }, [videoId]);

  return (
    <div className="d-flex justify-content-center mt-5">
      <div
        id="video1"
        data-video-id={videoId}
        style={{ width: "1230px", height: "691px" }}
      ></div>
    </div>
  );
};

export default ModsPreview;