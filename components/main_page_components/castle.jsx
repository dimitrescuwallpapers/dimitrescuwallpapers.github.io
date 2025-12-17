"use client";

import Image from "next/image";
import LegacyPreloaderLink from "@/components/LegacyPreloader/LegacyPreloaderLink";
import Castledimitrescu from "@/img/Castle-Dimitrescu/Featured.jpg";
import Castledimitrescu2 from "@/img/Castle-Dimitrescu/Featured2.jpg";
import Castledimitrescu3 from "@/img/Castle-Dimitrescu/Featured3.jpg";
import Castledimitrescu4 from "@/img/Castle-Dimitrescu/Featured4.jpg";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useCallback } from "react";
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

  const initScrollTriggers = useCallback(() => {
    const ctx = gsap.context(() => {
      gsap.to(castletextRef.current, {
        x: "-150%",
        ease: "none",
        scrollTrigger: {
          trigger: ".castleText",
          start: "top 100%",
          end: "top -150%",
          scrub: 2,
        },
      });

      const images = [
        { img: img1.current, trigger: img1div.current, rotate: 8 },
        { img: img2.current, trigger: img2div.current, rotate: -8 },
        { img: img3.current, trigger: img3div.current, rotate: 17 },
        { img: img4.current, trigger: img4div.current, rotate: -17 },
      ];

      images.forEach(({ img, trigger, rotate }) => {
        gsap.to(img, {
          scale: 0.9,
          rotate,
          ease: "none",
          scrollTrigger: {
            trigger,
            start: "top 30%",
            end: "top 0%",
            scrub: 2,
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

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
              />
              <div className="align-items-center d-flex justify-content-center featured-links">
                <LegacyPreloaderLink href="/castle-dimitrescu">
                  <Image
                    alt=""
                    src={Castledimitrescu}
                    className="w-100 h-100 img-fluid"
                  />
                </LegacyPreloaderLink>
              </div>
            </div>
            <div ref={img2div} className="castleimg sticky-featured">
              <Image
                ref={img2}
                alt=""
                src={Castledimitrescu2}
                className="w-100 h-100 img-fluid"
              />
              <div className="align-items-center d-flex justify-content-center featured-links">
                <LegacyPreloaderLink href="/castle-dimitrescu">
                  <Image
                    alt=""
                    src={Castledimitrescu2}
                    className="w-100 h-100 img-fluid"
                  />
                </LegacyPreloaderLink>
              </div>
            </div>
            <div ref={img3div} className="castleimg sticky-featured">
              <Image
                ref={img3}
                alt=""
                src={Castledimitrescu3}
                className="w-100 h-100 img-fluid"
              />
              <div className="align-items-center d-flex justify-content-center featured-links">
                <LegacyPreloaderLink href="/castle-dimitrescu">
                  <Image
                    alt=""
                    src={Castledimitrescu3}
                    className="w-100 h-100 img-fluid"
                  />
                </LegacyPreloaderLink>
              </div>
            </div>
            <div ref={img4div} className="castleimg sticky-featured">
              <Image
                ref={img4}
                alt=""
                src={Castledimitrescu4}
                className="w-100 h-100 img-fluid"
              />
              <div className="align-items-center d-flex justify-content-center featured-links">
                <LegacyPreloaderLink href="/castle-dimitrescu">
                  <Image
                    alt=""
                    src={Castledimitrescu4}
                    className="w-100 h-100 img-fluid"
                  />
                </LegacyPreloaderLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CastleDimitrescuSection;
