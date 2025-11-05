"use client";

import Image from "next/image";
import HauntingLove from "@/img/stories/haunting-love.webp";
import ChosenLove from "@/img/stories/chosen-love.webp";
import ForbiddenBlood from "@/img/stories/forbidden-blood.webp";
import NetherLove from "@/img/stories/nether-love.webp";
import SilentThirst from "@/img/stories/silent-thirst.webp";
import SecretRomance from "@/img/stories/secret-romance.webp";
import BoundByTheNight from "@/img/stories/bound-by-the-night.webp";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);
const StoriesSection = () => {
  const storiesTextRef = useRef(null);
  const scrollTriggerInstances = useRef([]);

  useGSAP(() => {
    // Wait for preloader to finish and page to be ready
    const initScrollTriggers = () => {
      // Small delay to ensure DOM is fully ready
      setTimeout(() => {
        ScrollTrigger.refresh();
      }, 100);

      const textTrigger = gsap.to(storiesTextRef.current, {
        x: "-231%",
        scrollTrigger: {
          trigger: ".storiesText",
          start: "top 100%",
          end: "top -150%",
          scrub: 2,
          invalidateOnRefresh: true,
        },
      });
      scrollTriggerInstances.current.push(textTrigger.scrollTrigger);

      let sections = gsap.utils.toArray(".story-slide");

      const sliderTrigger = gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: ".horizontal-sliders",
          pin: true,
          pinSpacing: true,
          scrub: 1,
          end: "+=3000",
          invalidateOnRefresh: true,
        },
      });
      scrollTriggerInstances.current.push(sliderTrigger.scrollTrigger);
    };

    // Check if preloader is still active
    const checkPreloader = () => {
      const preloader = document.querySelector(".introduction");
      const isVisible =
        preloader &&
        (preloader.offsetParent !== null ||
          window.getComputedStyle(preloader).display !== "none");

      if (isVisible) {
        // Preloader is still visible, wait a bit more
        setTimeout(checkPreloader, 100);
      } else {
        // Preloader is gone, wait a bit for exit animation to complete, then initialize
        setTimeout(() => {
          initScrollTriggers();
        }, 300);
      }
    };

    // Start checking after a short delay to allow initial render
    setTimeout(checkPreloader, 200);

    // Refresh on window resize
    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      
      scrollTriggerInstances.current.forEach((trigger) => {
        if (trigger) trigger.kill();
      });
      scrollTriggerInstances.current = [];
    };
  });

  return (
    <section className="featured slider-section" id="stories">
      <div className="storiesText">
        <h1 ref={storiesTextRef}>Stories</h1>
      </div>
      <div className="stories-container">
        <div className="horizontal-sliders">
          <div className="firststory story-slide">
            <h3 className="text-center gallery-headings haunting-love">
              A Haunting Love
              <br />
              Daniela Dimitrescu x Male Reader
            </h3>
            <div className="featured-item">
              <Image
                alt="A Haunting Love"
                src={HauntingLove}
                className="w-100 h-100 img-fluid"
                loading="lazy"
              />
              <div className="align-items-center d-flex justify-content-center featured-links">
                <a
                  href="https://www.wattpad.com/story/350865251-a-haunting-love-daniela-dimitrescu-x-male-reader"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    alt="A Haunting Love"
                    src={HauntingLove}
                    className="w-100 h-100 img-fluid"
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
          </div>
          <div className="story-slide">
            <h3 className="text-center gallery-headings chosen-love">
              Chosen Love
              <br />
              Daniela Dimitrescu x Male Reader
            </h3>
            <div className="featured-item">
              <Image
                alt="Chosen Love"
                src={ChosenLove}
                className="w-100 h-100 img-fluid"
                loading="lazy"
              />
              <div className="align-items-center d-flex justify-content-center featured-links">
                <a
                  href="https://www.wattpad.com/story/356304145-chosen-love-daniela-x-male-reader"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    alt="Chosen Love"
                    src={ChosenLove}
                    className="w-100 h-100 img-fluid"
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
          </div>
          <div className="story-slide">
            <h3 className="text-center gallery-headings bound-by-the-night">
              Bound By The Night
              <br />
              Daniela Dimitrescu x Male Reader
            </h3>
            <div className="featured-item">
              <Image
                alt="Bound By The Night"
                src={BoundByTheNight}
                className="w-100 h-100 img-fluid"
                loading="lazy"
              />
              <div className="align-items-center d-flex justify-content-center featured-links">
                <a
                  href="https://www.wattpad.com/story/390870565-bound-by-the-night-daniela-dimitrescu-x-male"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    alt="Bound By The Night"
                    src={BoundByTheNight}
                    className="w-100 h-100 img-fluid"
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
          </div>
          <div className="story-slide">
            <h3 className="text-center gallery-headings forbidden-blood">
              Forbidden Blood
              <br />
              Daniela Dimitrescu x Male Reader
            </h3>
            <div className="featured-item">
              <Image
                alt="Forbidden Blood"
                src={ForbiddenBlood}
                className="w-100 h-100 img-fluid"
                loading="lazy"
              />
              <div className="align-items-center d-flex justify-content-center featured-links">
                <a
                  href="https://www.wattpad.com/story/348173542-forbidden-blood-daniela-x-male-reader"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    alt="Forbidden Blood"
                    src={ForbiddenBlood}
                    className="w-100 h-100 img-fluid"
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
          </div>
          <div className="story-slide">
            <h3 className="text-center gallery-headings silent-thirst">
              Silent Thirst
              <br />
              Bela Dimitrescu x Male Reader
            </h3>
            <div className="featured-item">
              <Image
                alt="Silent Thirst"
                src={SilentThirst}
                className="w-100 h-100 img-fluid"
                loading="lazy"
              />
              <div className="align-items-center d-flex justify-content-center featured-links">
                <a
                  href="https://www.wattpad.com/story/356192964-silent-thirst-bela-x-male-reader"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    alt="Silent Thirst"
                    src={SilentThirst}
                    className="w-100 h-100 img-fluid"
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
          </div>
          <div className="story-slide">
            <h3 className="text-center gallery-headings nether-love">
              Nether Love
              <br />
              Cassandra Dimitrescu x Male Reader
            </h3>
            <div className="featured-item">
              <Image
                alt="Nether Love"
                src={NetherLove}
                className="w-100 h-100 img-fluid"
                loading="lazy"
              />
              <div className="align-items-center d-flex justify-content-center featured-links">
                <a
                  href="https://www.wattpad.com/story/359609925-nether-love-cassandra-x-male-reader"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    alt="Nether Love"
                    src={NetherLove}
                    className="w-100 h-100 img-fluid"
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
          </div>
          <div className="story-slide">
            <h3 className="text-center gallery-headings secret-romance">
              Secret Romance
              <br />
              Cassandra Dimitrescu x Male Reader
            </h3>
            <div className="featured-item">
              <Image
                alt="Secret Romance"
                src={SecretRomance}
                className="w-100 h-100 img-fluid"
                loading="lazy"
              />
              <div className="align-items-center d-flex justify-content-center featured-links">
                <a
                  href="https://www.wattpad.com/story/341080979-secret-romance-male-oc-x-cassandra-dimitrescu"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    alt="Secret Romance"
                    src={SecretRomance}
                    className="w-100 h-100 img-fluid"
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StoriesSection;
