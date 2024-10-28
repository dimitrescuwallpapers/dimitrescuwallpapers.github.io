"use client";

import { useEffect, useMemo } from "react";

const Video = () => {
  const videoIds = useMemo(
    () => [
      "FHwoH2yqHO4",
      "gjfqyhzYn8g",
      "uIqjr1bbq6M",
      "cNE9uZoS-_Q",
      "L-eUGRpHRH4",
      "MfJb83H1W1Y",
      "-iFg3Ub2oTM",
      "llWMVGPsoAo",
      "G4of_h6Hsgw",
      "AW7hpuvEflQ",
      "o4ZbqefBcaY",
      "Xl2G-aBMnho",
    ],
    []
  );

  useEffect(() => {
    const initializeYouTubePlayers = () => {
      if (window.YT && window.YT.Player) {
        videoIds.forEach((videoId, index) => {
          new YT.Player(`video${index + 1}`, {
            videoId: videoId,
            playerVars: {
              rel: 0,
            },
            events: {
              onReady: (event) => {
                event.target.setPlaybackQuality("hd1080");
              },
            },
          });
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

      window.onYouTubeIframeAPIReady = initializeYouTubePlayers;
    };

    loadYouTubeAPI();

    window.addEventListener("refreshVideo", initializeYouTubePlayers);

    return () => {
      window.removeEventListener("refreshVideo", initializeYouTubePlayers);
    };
  }, [videoIds]);

  return (
    <section id="model" className="model">
      {videoIds.map((videoId, index) => (
        <div
          key={index}
          id={`video${index + 1}`}
          className="model-viewer"
          data-video-id={videoId}
        ></div>
      ))}
    </section>
  );
};

export default Video;
