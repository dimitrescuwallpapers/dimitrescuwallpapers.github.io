"use client";

import Link from "next/link";
import Image from "next/image";
import Castledimitrescu from "@/img/Castle-Dimitrescu/Featured.jpg";
import Castledimitrescu2 from "@/img/Castle-Dimitrescu/Featured2.jpg";
import Castledimitrescu3 from "@/img/Castle-Dimitrescu/Featured3.jpg";
import Castledimitrescu4 from "@/img/Castle-Dimitrescu/Featured4.jpg";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useScrollTriggerAfterPreloader } from "@/hooks/useScrollTriggerAfterPreloader";
gsap.registerPlugin(ScrollTrigger);

const CastleDimitrescuSection = () => {
  const img1 = useRef(null);
  const img1div = useRef(null);
  const img2 = useRef(null);
  const img2div = useRef(null);
  const img3 = useRef(null);
  const img3div = useRef(null);
  const img4 = useRef(null);
  const img4div = useRef(null);
  const castletextRef = useRef(null);
  const scrollTriggerInstances = useRef([]);

  const initScrollTriggers = () => {
    const textTrigger = gsap.to(castletextRef.current, {
      x: "-150%",
      scrollTrigger: {
        trigger: ".castleText",
        start: "top 100%",
        end: "top -150%",
        scrub: 2,
        invalidateOnRefresh: true,
      },
    });
    scrollTriggerInstances.current.push(textTrigger.scrollTrigger);

    const img1Trigger = gsap.to(img1.current, {
      scale: 0.9,
      rotate: 8,
      scrollTrigger: {
        trigger: img1div.current,
        start: "top 30%",
        end: "top 0%",
        scrub: 2,
        invalidateOnRefresh: true,
      },
    });
    scrollTriggerInstances.current.push(img1Trigger.scrollTrigger);

    const img2Trigger = gsap.to(img2.current, {
      scale: 0.9,
      rotate: -8,
      scrollTrigger: {
        trigger: img2div.current,
        start: "top 30%",
        end: "top 0%",
        scrub: 2,
        invalidateOnRefresh: true,
      },
    });
    scrollTriggerInstances.current.push(img2Trigger.scrollTrigger);

    const img3Trigger = gsap.to(img3.current, {
      scale: 0.9,
      rotate: 17,
      scrollTrigger: {
        trigger: img3div.current,
        start: "top 30%",
        end: "top 0%",
        scrub: 2,
        invalidateOnRefresh: true,
      },
    });
    scrollTriggerInstances.current.push(img3Trigger.scrollTrigger);

    const img4Trigger = gsap.to(img4.current, {
      scale: 0.9,
      rotate: -17,
      scrollTrigger: {
        trigger: img4div.current,
        start: "top 30%",
        end: "top 0%",
        scrub: 2,
        invalidateOnRefresh: true,
      },
    });
    scrollTriggerInstances.current.push(img4Trigger.scrollTrigger);

    // Return cleanup function
    return () => {
      scrollTriggerInstances.current.forEach((trigger) => {
        if (trigger) trigger.kill();
      });
      scrollTriggerInstances.current = [];
    };
  };

  useScrollTriggerAfterPreloader(initScrollTriggers);

  return (
    <section className="featured">
      <div className="castleText">
        <h1 ref={castletextRef}>Castle Dimitrescu</h1>
      </div>
      <div className="container-fluid">
        <div className="justify-content-center gy-4 row">
          <div className="col-xl-9">
            <div ref={img1div} className="castleimg sticky-featured">
              <Image
                ref={img1}
                alt=""
                src={Castledimitrescu}
                className="w-100 h-100 img-fluid"
                loading="lazy"
              />
              <div className="align-items-center d-flex justify-content-center featured-links">
                <Link href="/castle-dimitrescu">
                  <Image
                    alt=""
                    src={Castledimitrescu}
                    className="w-100 h-100 img-fluid"
                    loading="lazy"
                  />
                </Link>
              </div>
            </div>
            <div ref={img2div} className="castleimg sticky-featured">
              <Image
                ref={img2}
                alt=""
                src={Castledimitrescu2}
                className="w-100 h-100 img-fluid"
                loading="lazy"
              />
              <div className="align-items-center d-flex justify-content-center featured-links">
                <Link href="/castle-dimitrescu">
                  <Image
                    alt=""
                    src={Castledimitrescu2}
                    className="w-100 h-100 img-fluid"
                    loading="lazy"
                  />
                </Link>
              </div>
            </div>
            <div ref={img3div} className="castleimg sticky-featured">
              <Image
                ref={img3}
                alt=""
                src={Castledimitrescu3}
                className="w-100 h-100 img-fluid"
                loading="lazy"
              />
              <div className="align-items-center d-flex justify-content-center featured-links">
                <Link href="/castle-dimitrescu">
                  <Image
                    alt=""
                    src={Castledimitrescu3}
                    className="w-100 h-100 img-fluid"
                    loading="lazy"
                  />
                </Link>
              </div>
            </div>
            <div ref={img4div} className="castleimg sticky-featured">
              <Image
                ref={img4}
                alt=""
                src={Castledimitrescu4}
                className="w-100 h-100 img-fluid"
                loading="lazy"
              />
              <div className="align-items-center d-flex justify-content-center featured-links">
                <Link href="/castle-dimitrescu">
                  <Image
                    alt=""
                    src={Castledimitrescu4}
                    className="w-100 h-100 img-fluid"
                    loading="lazy"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CastleDimitrescuSection;
