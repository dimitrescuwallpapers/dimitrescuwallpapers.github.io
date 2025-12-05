"use client";

import { useState, useEffect, useRef } from "react";
import Arrow from "@/img/arrow.png";
import gsap from "gsap";
import PreloaderLink from "@/components/preloader/PreloaderLink";

const ReviewsText = () => {
  let arrowref = useRef(null);
  const tl = useRef(null);

  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState({ x: -1000, y: -1000 });
  const [refreshKey, setRefreshKey] = useState(Date.now());

  const handleMouseEnter = (e) => {
    setPos({ x: e.clientX, y: e.clientY });
    setVisible(true);
    if (tl.current) {
      tl.current.play();
    }
  };

  const handleMouseLeave = () => {
    if (tl.current) {
      tl.current.reverse();
    }
  };

  const handleMouseMove = (e) => {
    setPos({ x: e.clientX, y: e.clientY });
  };

  // Force refresh when route changes
  useEffect(() => {
    const handleRouteChange = () => {
      setRefreshKey(Date.now());
      setVisible(false);
      setPos({ x: -1000, y: -1000 });
    };

    const handlePopState = () => {
      handleRouteChange();
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  useEffect(() => {
    const initAnimation = () => {
      if (arrowref.current && !tl.current) {
        tl.current = gsap.timeline({
          paused: true,
          onReverseComplete: () => setVisible(false),
        });
        tl.current.fromTo(
          arrowref.current,
          { rotation: -90, scale: 0 },
          { rotation: 0, scale: 1, duration: 0.5, ease: "power2.out" }
        );
      }
    };

    const timer = setTimeout(initAnimation, 50);
    return () => clearTimeout(timer);
  }, [refreshKey]);

  useEffect(() => {
    let elements = document.querySelectorAll(".reviewtext");
    let triggers = [];

    elements.forEach((element) => {
      let innerText = element.getAttribute("data-text") || element.innerText;
      element.setAttribute("data-text", innerText);
      element.innerHTML = "";

      let textContainer = document.createElement("div");
      textContainer.classList.add("block");

      for (let letter of innerText) {
        let span = document.createElement("span");
        span.innerText = letter.trim() === "" ? "\xa0" : letter;
        span.classList.add("letter");
        textContainer.appendChild(span);
      }

      element.appendChild(textContainer);
      element.appendChild(textContainer.cloneNode(true));
    });

    let mq = gsap.matchMedia();

    const trigger1 = gsap.fromTo(
      ".reviewtext .letter",
      { y: "0%" },
      {
        y: "-100%",
        duration: 0.6,
        ease: "cubic-bezier(0.76, 0, 0.024, 1)",
        stagger: 0.03,
        scrollTrigger: {
          trigger: ".reviewtextcontainer",
          start: "top 80%",
          end: "top 80%",
          toggleActions: "play none none none",
          scrub: true,
        },
      }
    );
    triggers.push(trigger1.scrollTrigger);

    mq.add("(max-width: 991px)", () => {
      const trigger2 = gsap.fromTo(
        ".reviewtext .letter",
        { y: "0%" },
        {
          y: "-100%",
          duration: 0.6,
          ease: "cubic-bezier(0.76, 0, 0.024, 1)",
          stagger: 0.03,
          scrollTrigger: {
            trigger: ".reviewtextcontainer",
            start: "top 5%",
            end: "top 5%",
            toggleActions: "play none none none",
            scrub: true,
          },
        }
      );
      triggers.push(trigger2.scrollTrigger);
    });

    return () => {
      triggers.forEach((trigger) => {
        if (trigger) trigger.kill();
      });
      mq.kill();
    };
  }, [refreshKey]);

  return (
    <div key={refreshKey} className="text-center reviewtextcontainer">
      <PreloaderLink
        href="/write-a-review"
        preloaderText="Write a Review"
        className="reviewtext mx-auto"
        data-text="Write a Review"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
      >
        Write a Review
      </PreloaderLink>
      <img
        ref={arrowref}
        src={Arrow.src}
        alt="arrow"
        className="arrow-cursor"
        style={{
          position: "fixed",
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          display: visible ? "block" : "none",
          pointerEvents: "none",
          transform: "translate(-50%, -50%)",
          transition: "transform 0.1s ease-out",
        }}
      />
    </div>
  );
};

export default ReviewsText;
