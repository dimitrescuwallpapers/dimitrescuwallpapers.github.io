"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

const Videos = () => {
  const previewsTextRef = useRef(null);
  const video1 = useRef(null);
  const video2 = useRef(null);

  useGSAP(() => {
    gsap.to(previewsTextRef.current, {
      x: "-184%",
      scrollTrigger: {
        trigger: ".previewsText",
        start: "top 100%",
        end: "top -150%",
        scrub: 2,
      },
    });

    gsap.from(video1.current, {
      x: "-50%",
      y: "-350",
      scale: 1,
      scrollTrigger: {
        trigger: video1.current,
        start: "top 100%",
        end: "top 0%",
        scrub: 2,
      },
    });

    gsap.from(video2.current, {
      x: "50%",
      y: "350",
      scale: 1,
      scrollTrigger: {
        trigger: video2.current,
        start: "top 200%",
        end: "top 90%",
        scrub: 2,
      },
    });
  });

  const video1Id = "CsSbENFf1pQ";
  const video2Id = "GnnQDgbmapE";
  const player1Instance = useRef(null);
  const player2Instance = useRef(null);

  const setPlaybackQuality = (player) => {
    if (player && player.setPlaybackQuality) {
      player.setPlaybackQuality("hd1080");
    }
  };

  const initializeYouTubePlayer = (videoId, playerInstance, elementId) => {
    if (playerInstance.current && playerInstance.current.destroy) {
      playerInstance.current.destroy();
    }

    if (window.YT && window.YT.Player) {
      playerInstance.current = new YT.Player(elementId, {
        videoId: videoId,
        playerVars: {
          rel: 0,
          width: 1230,
          height: 691,
        },
        events: {
          onReady: (event) => {
            setPlaybackQuality(event.target);
            window.dispatchEvent(new CustomEvent("videoThumbnailLoaded"));

            const intervalId = setInterval(() => {
              setPlaybackQuality(event.target);
            }, 2000);

            event.target.addEventListener("onStateChange", (stateEvent) => {
              if (stateEvent.data === YT.PlayerState.PLAYING) {
                setPlaybackQuality(event.target);
              }
            });

            playerInstance.current.qualityCheckInterval = intervalId;
          },
        },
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

      window.onYouTubeIframeAPIReady = () => {
        initializeYouTubePlayer(video1Id, player1Instance, "video1");
        initializeYouTubePlayer(video2Id, player2Instance, "video2");
      };
    } else {
      initializeYouTubePlayer(video1Id, player1Instance, "video1");
      initializeYouTubePlayer(video2Id, player2Instance, "video2");
    }
  };

  useEffect(() => {
    loadYouTubeAPI();

    window.addEventListener("refreshVideo", () => {
      initializeYouTubePlayer(video1Id, player1Instance, "video1");
      initializeYouTubePlayer(video2Id, player2Instance, "video2");
    });

    return () => {
      window.removeEventListener("refreshVideo", () => {
        initializeYouTubePlayer(video1Id, player1Instance, "video1");
        initializeYouTubePlayer(video2Id, player2Instance, "video2");
      });

      if (player1Instance.current && player1Instance.current.destroy) {
        clearInterval(player1Instance.current.qualityCheckInterval);
        player1Instance.current.destroy();
      }
      if (player2Instance.current && player2Instance.current.destroy) {
        clearInterval(player2Instance.current.qualityCheckInterval);
        player2Instance.current.destroy();
      }
      player1Instance.current = null;
      player2Instance.current = null;
    };
  }, []);

  return (
    <div id="previews">
      <div className="container-fluid">
        <div className="previewsText">
          <h1 ref={previewsTextRef}>Previews</h1>
        </div>
      </div>
      <div ref={video1}>
        <div className="container-fluid">
          <h2 className="text-center featured-heading mb-5 mt-5">Mods Video</h2>
        </div>
        <div className="d-flex justify-content-center mt-5">
          <div
            id="video1"
            data-video-id={video1Id}
            style={{
              width: "1230px",
              height: "691px",
            }}
          ></div>
        </div>
      </div>

      <div ref={video2}>
        <div className="container-fluid">
          <h2 className="text-center featured-heading mb-5 mt-5">
            Music Video
          </h2>
        </div>
        <div className="d-flex justify-content-center mt-5">
          <div
            id="video2"
            data-video-id={video2Id}
            style={{
              width: "1230px",
              height: "691px",
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default Videos;
