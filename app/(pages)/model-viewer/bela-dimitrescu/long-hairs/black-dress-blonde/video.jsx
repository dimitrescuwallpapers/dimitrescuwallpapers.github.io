"use client";

import { useEffect, useMemo } from "react";

const Video = () => {
  const videoIds = useMemo(
    () => [
      "1GTdvRufE-E",
      "TmkDYoX-6do",
      "_zQOzKB2WGM",
      "aMiH4yn38KM",
      "ZvT4SzPN0mU",
      "CWajBTU_X3s",
      "4szIJPghRL4",
      "2CQBFUjpd50",
      "alieQkCS0oo",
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
