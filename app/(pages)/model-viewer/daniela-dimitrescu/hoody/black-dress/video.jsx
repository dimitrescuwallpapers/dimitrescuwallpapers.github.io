"use client";

import { useEffect, useMemo, useRef } from "react";

const Video = () => {
  const videoIds = useMemo(
    () => [
      "YtTPyTdfFvY",
      "Ct5AhX5Ax5s",
      "zOEpA5ZF94A",
      "vr7VxddqjcI",
      "sQjae6giIOw",
      "doAiSqVD_sY",
      "Av4XE2yhdhQ",
      "hm0K9CExY8w",
      "-9ng6w_YI2M",
      "W0zn3ZFwEmM",
      "XaSgm8YBaPw",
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
