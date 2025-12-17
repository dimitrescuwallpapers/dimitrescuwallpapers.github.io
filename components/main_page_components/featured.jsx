"use client";

import Image from "next/image";
import LegacyPreloaderLink from "@/components/LegacyPreloader/LegacyPreloaderLink";
import Bela1 from "@/img/gallery/Bela-Dimitrescu/Featured/Bela-1.jpg";
import Bela2 from "@/img/gallery/Bela-Dimitrescu/Featured/Bela-2.jpg";
import Bela3 from "@/img/gallery/Bela-Dimitrescu/Featured/Bela-3.jpg";
import Bela4 from "@/img/gallery/Bela-Dimitrescu/Featured/Bela-4.jpg";
import Bela5 from "@/img/gallery/Bela-Dimitrescu/Featured/Bela-5.jpg";
import Cassandra1 from "@/img/gallery/Cassandra-Dimitrescu/Featured/Cassandra-1.jpg";
import Cassandra2 from "@/img/gallery/Cassandra-Dimitrescu/Featured/Cassandra-2.jpg";
import Cassandra3 from "@/img/gallery/Cassandra-Dimitrescu/Featured/Cassandra-3.jpg";
import Cassandra4 from "@/img/gallery/Cassandra-Dimitrescu/Featured/Cassandra-4.jpg";
import Cassandra5 from "@/img/gallery/Cassandra-Dimitrescu/Featured/Cassandra-5.jpg";
import Daniela1 from "@/img/gallery/Daniela-Dimitrescu/Featured/Daniela-1.jpg";
import Daniela2 from "@/img/gallery/Daniela-Dimitrescu/Featured/Daniela-2.jpg";
import Daniela3 from "@/img/gallery/Daniela-Dimitrescu/Featured/Daniela-3.jpg";
import Daniela4 from "@/img/gallery/Daniela-Dimitrescu/Featured/Daniela-4.jpg";
import Daniela5 from "@/img/gallery/Daniela-Dimitrescu/Featured/Daniela-5.jpg";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useCallback } from "react";
import { useScrollTriggerAfterPreloader } from "@/hooks/useScrollTriggerAfterPreloader";
import GalleryText from "@/components/main_page_components/galleryText";

gsap.registerPlugin(ScrollTrigger);

const FeaturedSection = () => {
  const featuredtextRef = useRef(null);
  const bela1 = useRef(null);
  const cassandra1 = useRef(null);
  const daniela1 = useRef(null);
  const bela2 = useRef(null);
  const cassandra2 = useRef(null);
  const daniela2 = useRef(null);
  const bela3 = useRef(null);
  const cassandra3 = useRef(null);
  const daniela3 = useRef(null);
  const bela4 = useRef(null);
  const cassandra4 = useRef(null);
  const daniela4 = useRef(null);
  const bela5 = useRef(null);
  const cassandra5 = useRef(null);
  const daniela5 = useRef(null);

  const initScrollTriggers = useCallback(() => {
    const ctx = gsap.context(() => {
      gsap.to(featuredtextRef.current, {
        x: "190%",
        ease: "none",
        scrollTrigger: {
          trigger: ".featuredText",
          start: "top 100%",
          end: "top -150%",
          scrub: 2,
        },
      });

      const mm = gsap.matchMedia();

      // Desktop animations
      mm.add("(min-width: 992px)", () => {
        // Bela desktop
        const belaRefs = [bela1, bela2, bela3, bela4, bela5];
        belaRefs.forEach((ref) => {
          gsap.fromTo(
            ref.current,
            { x: "-60%", y: "-2%" },
            {
              x: 0,
              y: 0,
              ease: "power1.out",
              scrollTrigger: {
                trigger: ref.current,
                start: "top 100%",
                end: "top 0%",
                scrub: 1,
              },
            }
          );
        });

        // Cassandra desktop
        const cassandraData = [
          { ref: cassandra1, y: "2%" },
          { ref: cassandra2, y: "9%" },
          { ref: cassandra3, y: "9%" },
          { ref: cassandra4, y: "9%" },
          { ref: cassandra5, y: "9%" },
        ];
        cassandraData.forEach(({ ref, y }) => {
          gsap.fromTo(
            ref.current,
            { y },
            {
              y: 0,
              ease: "power1.out",
              scrollTrigger: {
                trigger: ref.current,
                start: "top 100%",
                end: "top 0%",
                scrub: 1,
              },
            }
          );
        });

        // Daniela desktop
        const danielaRefs = [daniela1, daniela2, daniela3, daniela4, daniela5];
        danielaRefs.forEach((ref) => {
          gsap.fromTo(
            ref.current,
            { x: "60%", y: "-2%" },
            {
              x: 0,
              y: 0,
              ease: "power1.out",
              scrollTrigger: {
                trigger: ref.current,
                start: "top 100%",
                end: "top 0%",
                scrub: 1,
              },
            }
          );
        });
      });

      // Mobile animations
      mm.add("(max-width: 991px)", () => {
        // Bela mobile
        const belaRefs = [bela1, bela2, bela3, bela4, bela5];
        belaRefs.forEach((ref) => {
          gsap.fromTo(
            ref.current,
            { x: "-100%", y: "-10%" },
            {
              x: 0,
              y: 0,
              ease: "power3.out",
              scrollTrigger: {
                trigger: ref.current,
                start: "top 100%",
                end: "top -10%",
                scrub: 2,
              },
            }
          );
        });

        // Cassandra mobile
        const cassandraRefs = [
          cassandra1,
          cassandra2,
          cassandra3,
          cassandra4,
          cassandra5,
        ];
        cassandraRefs.forEach((ref) => {
          gsap.fromTo(
            ref.current,
            { x: "100%", y: "-10%" },
            {
              x: 0,
              y: 0,
              ease: "power3.out",
              scrollTrigger: {
                trigger: ref.current,
                start: "top 100%",
                end: "top -10%",
                scrub: 2,
              },
            }
          );
        });

        // Daniela mobile
        const danielaData = [
          { ref: daniela1, y: "10%" },
          { ref: daniela2, y: "15%" },
          { ref: daniela3, y: "15%" },
          { ref: daniela4, y: "15%" },
          { ref: daniela5, y: "15%" },
        ];
        danielaData.forEach(({ ref, y }) => {
          gsap.fromTo(
            ref.current,
            { y },
            {
              y: 0,
              ease: "power3.out",
              scrollTrigger: {
                trigger: ref.current,
                start: "top 100%",
                end: "top -10%",
                scrub: 2,
              },
            }
          );
        });
      });
    });

    return () => ctx.revert();
  }, []);

  useScrollTriggerAfterPreloader(initScrollTriggers);

  return (
    <>
      <section id="featured" className="featured">
        <div className="container-fluid">
          <div className="featuredText">
            <h1 ref={featuredtextRef}>Featured Photos</h1>
          </div>
          <div className="row gy-4 justify-content-center">
            <div ref={bela1} className="col-xl-3 col-lg-4 col-md-6 col-6">
              <h3 className="text-center gallery-headings bela-featured-heading">
                Bela Dimitrescu
              </h3>
              <div className="featured-item">
                <Image
                  src={Bela1}
                  className="img-fluid w-100 h-100"
                  alt="Bela Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <LegacyPreloaderLink href="/gallery/bela-dimitrescu/portraits/hoody/black-dress">
                    <Image
                      src={Bela1}
                      className="img-fluid w-100 h-100"
                      alt="Bela Dimitrescu"
                    />
                  </LegacyPreloaderLink>
                </div>
              </div>
              <div ref={bela2} className="featured-item mt-3">
                <Image
                  src={Bela2}
                  className="img-fluid w-100 h-100"
                  alt="Bela Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <LegacyPreloaderLink href="/gallery/bela-dimitrescu/portraits/long-hairs/black-dress-blonde">
                    <Image
                      src={Bela2}
                      className="img-fluid w-100 h-100"
                      alt="Bela Dimitrescu"
                    />
                  </LegacyPreloaderLink>
                </div>
              </div>
              <div ref={bela3} className="featured-item mt-3">
                <Image
                  src={Bela3}
                  className="img-fluid w-100 h-100"
                  alt="Bela Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <LegacyPreloaderLink href="/gallery/bela-dimitrescu/portraits/long-hairs/white-dress-blonde">
                    <Image
                      src={Bela3}
                      className="img-fluid w-100 h-100"
                      alt="Bela Dimitrescu"
                    />
                  </LegacyPreloaderLink>
                </div>
              </div>
              <div ref={bela4} className="featured-item mt-3">
                <Image
                  src={Bela4}
                  className="img-fluid w-100 h-100"
                  alt="Bela Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <LegacyPreloaderLink href="/gallery/bela-dimitrescu/edited/white-dress">
                    <Image
                      src={Bela4}
                      className="img-fluid w-100 h-100"
                      alt="Bela Dimitrescu"
                    />
                  </LegacyPreloaderLink>
                </div>
              </div>
              <div ref={bela5} className="featured-item mt-3">
                <Image
                  src={Bela5}
                  className="img-fluid w-100 h-100"
                  alt="Bela Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <LegacyPreloaderLink href="/gallery/bela-dimitrescu/portraits/hoody/mix">
                    <Image
                      src={Bela5}
                      className="img-fluid w-100 h-100"
                      alt="Bela Dimitrescu"
                    />
                  </LegacyPreloaderLink>
                </div>
              </div>
            </div>
            <div ref={cassandra1} className="col-xl-3 col-lg-4 col-md-6 col-6">
              <h3 className="text-center gallery-headings">
                Cassandra Dimitrescu
              </h3>
              <div className="featured-item">
                <Image
                  src={Cassandra1}
                  className="img-fluid w-100 h-100"
                  alt="Cassandra Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/portraits/hoody/black-dress">
                    <Image
                      src={Cassandra1}
                      className="img-fluid w-100 h-100"
                      alt="Cassandra Dimitrescu"
                    />
                  </LegacyPreloaderLink>
                </div>
              </div>
              <div ref={cassandra2} className="featured-item mt-3">
                <Image
                  src={Cassandra2}
                  className="img-fluid w-100 h-100"
                  alt="Cassandra Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/portraits/long-hairs/black-dress-brunette">
                    <Image
                      src={Cassandra2}
                      className="img-fluid w-100 h-100"
                      alt="Cassandra Dimitrescu"
                    />
                  </LegacyPreloaderLink>
                </div>
              </div>
              <div ref={cassandra3} className="featured-item mt-3">
                <Image
                  src={Cassandra3}
                  className="img-fluid w-100 h-100"
                  alt="Cassandra Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/portraits/long-hairs/white-dress-brunette">
                    <Image
                      src={Cassandra3}
                      className="img-fluid w-100 h-100"
                      alt="Cassandra Dimitrescu"
                    />
                  </LegacyPreloaderLink>
                </div>
              </div>
              <div ref={cassandra4} className="featured-item mt-3">
                <Image
                  src={Cassandra4}
                  className="img-fluid w-100 h-100"
                  alt="Cassandra Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/edited/white-dress">
                    <Image
                      src={Cassandra4}
                      className="img-fluid w-100 h-100"
                      alt="Cassandra Dimitrescu"
                    />
                  </LegacyPreloaderLink>
                </div>
              </div>
              <div ref={cassandra5} className="featured-item mt-3">
                <Image
                  src={Cassandra5}
                  className="img-fluid w-100 h-100"
                  alt="Cassandra Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/portraits/hoody/mix">
                    <Image
                      src={Cassandra5}
                      className="img-fluid w-100 h-100"
                      alt="Cassandra Dimitrescu"
                    />
                  </LegacyPreloaderLink>
                </div>
              </div>
            </div>
            <div ref={daniela1} className="col-xl-3 col-lg-4 col-md-6 col-6">
              <h3 className="text-center gallery-headings">
                Daniela Dimitrescu
              </h3>
              <div className="featured-item">
                <Image
                  src={Daniela1}
                  className="img-fluid w-100 h-100"
                  alt="Daniela Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/hoody/black-dress">
                    <Image
                      src={Daniela1}
                      className="img-fluid w-100 h-100"
                      alt="Daniela Dimitrescu"
                    />
                  </LegacyPreloaderLink>
                </div>
              </div>
              <div ref={daniela2} className="featured-item mt-3">
                <Image
                  src={Daniela2}
                  className="img-fluid w-100 h-100"
                  alt="Daniela Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/long-hairs/black-dress-red">
                    <Image
                      src={Daniela2}
                      className="img-fluid w-100 h-100"
                      alt="Daniela Dimitrescu"
                    />
                  </LegacyPreloaderLink>
                </div>
              </div>
              <div ref={daniela3} className="featured-item mt-3">
                <Image
                  src={Daniela3}
                  className="img-fluid w-100 h-100"
                  alt="Daniela Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/long-hairs/white-dress-red">
                    <Image
                      src={Daniela3}
                      className="img-fluid w-100 h-100"
                      alt="Daniela Dimitrescu"
                    />
                  </LegacyPreloaderLink>
                </div>
              </div>
              <div ref={daniela4} className="featured-item mt-3">
                <Image
                  src={Daniela4}
                  className="img-fluid w-100 h-100"
                  alt="Daniela Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/edited/white-dress">
                    <Image
                      src={Daniela4}
                      className="img-fluid w-100 h-100"
                      alt="Daniela Dimitrescu"
                    />
                  </LegacyPreloaderLink>
                </div>
              </div>
              <div ref={daniela5} className="featured-item mt-3">
                <Image
                  src={Daniela5}
                  className="img-fluid w-100 h-100"
                  alt="Daniela Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/hoody/mix">
                    <Image
                      src={Daniela5}
                      className="img-fluid w-100 h-100"
                      alt="Daniela Dimitrescu"
                    />
                  </LegacyPreloaderLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <GalleryText />
    </>
  );
};

export default FeaturedSection;
