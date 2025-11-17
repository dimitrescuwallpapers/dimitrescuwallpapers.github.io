"use client";

import { useEffect, useMemo, useRef } from "react";

const Video = () => {
  const videoIds = useMemo(
    () => [
      "ACnbUDBLZog",
      "XjhZSlV_TEk",
      "mU_FCSpC8NA",
      "1AYkS0_DpHg",
      "y09cuEjla8Y",
      "zXVRe8J1SsY",
      "a_zLxFf7j0o",
      "1N9v5OAVWUU",
      "wCQP4lPHdpk",
    ],
    []
  );

  const playerInstances = useRef([]);

  const initializeYouTubePlayers = () => {
    playerInstances.current.forEach((player) => {
      if (player && player.destroy) player.destroy();
    });
    playerInstances.current = [];

    if (window.YT && window.YT.Player) {
      videoIds.forEach((videoId, index) => {
        const player = new YT.Player(`video${index + 1}`, {
          videoId: videoId,
          playerVars: { rel: 0 },
          events: {
            onReady: (event) => {
              event.target.setPlaybackQuality("hd1080");
              window.dispatchEvent(new CustomEvent("videoThumbnailLoaded"));
            },
          },
        });
        playerInstances.current.push(player);
      });
    } else {
      console.error("YouTube API not loaded.");
    }
  };

  const loadYouTubeAPI = () => {
    if (!window.YT) {
      const scriptTag = document.createElement("script");
      scriptTag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName("script")[0];
      firstScriptTag.parentNode.insertBefore(scriptTag, firstScriptTag);

      window.onYouTubeIframeAPIReady = initializeYouTubePlayers;
    } else {
      initializeYouTubePlayers();
    }
  };

  useEffect(() => {
    loadYouTubeAPI();

    window.addEventListener("refreshVideo", initializeYouTubePlayers);

    return () => {
      window.removeEventListener("refreshVideo", initializeYouTubePlayers);

      playerInstances.current.forEach((player) => {
        if (player && player.destroy) player.destroy();
      });
      playerInstances.current = [];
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
