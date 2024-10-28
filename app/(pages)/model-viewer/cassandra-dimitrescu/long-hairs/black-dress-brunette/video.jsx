"use client";

import { useEffect, useMemo } from "react";

const Video = () => {
  const videoIds = useMemo(
    () => [
      "Z6as-StPoGU",
      "EfOvXEsggYI",
      "3bdn_EV3AoU",
      "ta3ecrD39ts",
      "K1ru_sfFvhA",
      "lgHtvd63Yug",
      "39_UbOzUabI",
      "Bfna3IqNTSY",
      "p-aZGbtvoOs",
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
