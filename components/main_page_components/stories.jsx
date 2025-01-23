"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import HauntingLove from "@/img/stories/haunting-love.webp";
import ChosenLove from "@/img/stories/chosen-love.webp";
import ForbiddenBlood from "@/img/stories/forbidden-blood.webp";
import NetherLove from "@/img/stories/nether-love.webp";
import SilentThirst from "@/img/stories/silent-thirst.webp";
import SecretRomance from "@/img/stories/secret-romance.webp";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

const StoriesSection = () => {
  const storiesTextRef = useRef(null);

  useGSAP(() => {
    gsap.to(storiesTextRef.current, {
      x: "-231%",
      scrollTrigger: {
        trigger: ".storiesText",
        start: "top 100%",
        end: "top -150%",
        scrub: 2,
      },
    });
  });

  return (
    <section className="featured" id="stories">
      <div className="container-fluid">
        <div className="storiesText">
          <h1 ref={storiesTextRef}>Stories</h1>
        </div>
        <div className="justify-content-center gy-4 row">
          <div className="col-md-6 col-lg-4 col-6 col-xl-custom-5">
            <h3 className="text-center gallery-headings">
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
          <div className="col-md-6 col-lg-4 col-6 col-xl-custom-5">
            <h3 className="text-center gallery-headings">
              Chosen Love
              <br />
              Daniela Dimitrescu x Male Reader
            </h3>
            <div className="featured-item chosen-love">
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
          <div className="col-md-6 col-lg-4 col-6 col-xl-custom-5">
            <h3 className="text-center gallery-headings">
              Forbidden Blood
              <br />
              Daniela Dimitrescu x Male Reader
            </h3>
            <div className="featured-item forbidden-blood">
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
          <div className="col-md-6 col-lg-4 col-6 col-xl-custom-5">
            <h3 className="text-center gallery-headings">
              Nether Love
              <br />
              Cassandra Dimitrescu x Male Reader
            </h3>
            <div className="featured-item nether-love">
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
          <div className="col-md-6 col-lg-4 col-6 col-xl-custom-5">
            <h3 className="text-center gallery-headings">
              Silent Thirst
              <br />
              Bela Dimitrescu x Male Reader
            </h3>
            <div className="featured-item silent-thirst">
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
          <div className="col-md-6 col-lg-4 col-6 col-xl-custom-5">
            <h3 className="text-center gallery-headings">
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
