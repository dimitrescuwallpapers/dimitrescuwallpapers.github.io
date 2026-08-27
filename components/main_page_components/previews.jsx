"use client";

import { useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useScrollTriggerAfterPreloader } from "@/hooks/useScrollTriggerAfterPreloader";
import Script from "next/script";

gsap.registerPlugin(ScrollTrigger);

const Previews = () => {
  const previewsTextRef = useRef(null);
  const video1 = useRef(null);
  const video2 = useRef(null);
  const video3 = useRef(null);
  const video4 = useRef(null);
  const player1Instance = useRef(null);
  const player2Instance = useRef(null);
  const player3Instance = useRef(null);
  const player4Instance = useRef(null);
  const video1Id = "CsSbENFf1pQ";
  const video2Id = "GnnQDgbmapE";
  const video3Id = "Hc-aqdSW118";
  const video4Id = "DtewG8bT_i4";

  const initScrollTriggers = useCallback(() => {
    const ctx = gsap.context(() => {
      gsap.to(previewsTextRef.current, {
        x: "-184%",
        ease: "none",
        scrollTrigger: {
          trigger: ".previewsText",
          start: "top 100%",
          end: "top -150%",
          scrub: 2,
        },
      });

      gsap.fromTo(
        video1.current,
        { x: "-50%", y: -350 },
        {
          x: 0,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: video1.current,
            start: "top 100%",
            end: "top 0%",
            scrub: 2,
          },
        }
      );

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

      gsap.from(video3.current, {
        x: "-50%",
        y: "350",
        scale: 1,
        scrollTrigger: {
          trigger: video3.current,
          start: "top 200%",
          end: "top 90%",
          scrub: 2,
        },
      });

      gsap.from(video4.current, {
        x: "50%",
        y: "350",
        scale: 1,
        scrollTrigger: {
          trigger: video4.current,
          start: "top 200%",
          end: "top 90%",
          scrub: 2,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  useScrollTriggerAfterPreloader(initScrollTriggers);

  const setPlaybackQuality = (player) => {
    if (player && player.setPlaybackQuality) {
      player.setPlaybackQuality("hd1080");
    }
  };

  const initializeYouTubePlayer = (videoId, playerInstance, elementId) => {
    if (playerInstance.current) return;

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
    }
  };

  const loadYouTubeAPI = () => {
    if (window.YT) {
      initializeYouTubePlayer(video1Id, player1Instance, "video1");
      initializeYouTubePlayer(video2Id, player2Instance, "video2");
      initializeYouTubePlayer(video3Id, player3Instance, "video3");
      initializeYouTubePlayer(video4Id, player4Instance, "video4");
      return;
    }

    window.onYouTubeIframeAPIReady = () => {
      initializeYouTubePlayer(video1Id, player1Instance, "video1");
      initializeYouTubePlayer(video2Id, player2Instance, "video2");
      initializeYouTubePlayer(video3Id, player3Instance, "video3");
      initializeYouTubePlayer(video4Id, player4Instance, "video4");
    };
  };

  useEffect(() => {
    loadYouTubeAPI();

    const handleRefresh = () => {
      initializeYouTubePlayer(video1Id, player1Instance, "video1");
      initializeYouTubePlayer(video2Id, player2Instance, "video2");
      initializeYouTubePlayer(video3Id, player3Instance, "video3");
      initializeYouTubePlayer(video4Id, player4Instance, "video4");
    };

    window.addEventListener("refreshVideo", handleRefresh);

    return () => {
      window.removeEventListener("refreshVideo", handleRefresh);

      if (player1Instance.current) {
        clearInterval(player1Instance.current.qualityCheckInterval);
        player1Instance.current.destroy();
        player1Instance.current = null;
      }
      if (player2Instance.current) {
        clearInterval(player2Instance.current.qualityCheckInterval);
        player2Instance.current.destroy();
        player2Instance.current = null;
      }
      if (player3Instance.current) {
        clearInterval(player3Instance.current.qualityCheckInterval);
        player3Instance.current.destroy();
        player3Instance.current = null;
      }
      if (player4Instance.current) {
        clearInterval(player4Instance.current.qualityCheckInterval);
        player4Instance.current.destroy();
        player4Instance.current = null;
      }
    };
  }, []);

  return (
    <div id="previews">
      <Script
        src="https://www.youtube.com/iframe_api"
        strategy="lazyOnload"
        onLoad={loadYouTubeAPI}
      />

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

      <div ref={video3}>
        <div className="d-flex justify-content-center mt-5">
          <div
            id="video3"
            data-video-id={video3Id}
            style={{
              width: "1230px",
              height: "691px",
            }}
          ></div>
        </div>
      </div>

      <div ref={video4}>
        <div className="d-flex justify-content-center mt-5">
          <div
            id="video4"
            data-video-id={video4Id}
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

export default Previews;
