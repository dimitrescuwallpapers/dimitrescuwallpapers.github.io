"use client";

import { useEffect, useMemo } from "react";

const Video = () => {
  const videoIds = useMemo(
    () => [
      "VovQhre5X84",
      "9rcJKIDZUJw",
      "5NU-lNd2Q44",
      "mPN08R80gEU",
      "Xvl7jxAKFwA",
      "6-r5fNXPSaU",
      "foYdJv2OL7o",
      "iOrUYr_5qlQ",
      "lJto4gofGKg",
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
