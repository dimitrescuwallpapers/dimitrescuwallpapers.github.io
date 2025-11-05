"use client";

import Image from "next/image";
import BelaAI from "@/img/ai-characters/Bela-Dimitrescu.webp";
import CassandraAI from "@/img/ai-characters/Cassandra-Dimitrescu.webp";
import DanielaAI from "@/img/ai-characters/Daniela-Dimitrescu.webp";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useScrollTriggerAfterPreloader } from "@/hooks/useScrollTriggerAfterPreloader";
gsap.registerPlugin(ScrollTrigger);
const AiCharacters = () => {
  const aiTextRef = useRef(null);
  const bela = useRef(null);
  const cassandra = useRef(null);
  const daniela = useRef(null);
  const scrollTriggerInstances = useRef([]);
  const matchMediaRef = useRef(null);

  const initScrollTriggers = () => {
    const textTrigger = gsap.to(aiTextRef.current, {
      x: "157%",
      scrollTrigger: {
        trigger: ".aiText",
        start: "top 100%",
        end: "top -150%",
        scrub: 2,
        invalidateOnRefresh: true,
      },
    });
    scrollTriggerInstances.current.push(textTrigger.scrollTrigger);

    let mm = gsap.matchMedia();
    matchMediaRef.current = mm;

    mm.add("(min-width: 991px)", () => {
      const belaTrigger = gsap.from(bela.current, {
        scale: 0.5,
        duration: 0.1,
        ease: "power1.out",
        scrollTrigger: {
          trigger: ".bela-ai",
          start: "top 100%",
          end: "top 0%",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
      scrollTriggerInstances.current.push(belaTrigger.scrollTrigger);
    });

    mm.add("(max-width: 991px)", () => {
      const belaMobileTrigger = gsap.from(bela.current, {
        scale: 0.3,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".bela-ai",
          start: "top 95%",
          end: "top 60%",
          scrub: 5,
          invalidateOnRefresh: true,
        },
      });
      scrollTriggerInstances.current.push(belaMobileTrigger.scrollTrigger);
    });

    mm.add("(min-width: 991px)", () => {
      const cassandraTrigger = gsap.from(cassandra.current, {
        scale: 0.5,
        duration: 0.1,
        ease: "power1.out",
        scrollTrigger: {
          trigger: ".cassandra-ai",
          start: "top 100%",
          end: "top 0%",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
      scrollTriggerInstances.current.push(cassandraTrigger.scrollTrigger);
    });

    mm.add("(max-width: 991px)", () => {
      const cassandraMobileTrigger = gsap.from(cassandra.current, {
        scale: 0.3,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".cassandra-ai",
          start: "top 95%",
          end: "top 60%",
          scrub: 5,
          invalidateOnRefresh: true,
        },
      });
      scrollTriggerInstances.current.push(cassandraMobileTrigger.scrollTrigger);
    });

    mm.add("(min-width: 991px)", () => {
      const danielaTrigger = gsap.from(daniela.current, {
        scale: 0.5,
        duration: 0.1,
        ease: "power1.out",
        scrollTrigger: {
          trigger: ".daniela-ai",
          start: "top 100%",
          end: "top 0%",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
      scrollTriggerInstances.current.push(danielaTrigger.scrollTrigger);
    });

    mm.add("(max-width: 991px)", () => {
      const danielaMobileTrigger = gsap.from(daniela.current, {
        scale: 0.3,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".daniela-ai",
          start: "top 100%",
          end: "top 90%",
          scrub: 5,
          invalidateOnRefresh: true,
        },
      });
      scrollTriggerInstances.current.push(danielaMobileTrigger.scrollTrigger);
    });

    // Return cleanup function
    return () => {
      scrollTriggerInstances.current.forEach((trigger) => {
        if (trigger) trigger.kill();
      });
      scrollTriggerInstances.current = [];
      if (matchMediaRef.current) {
        matchMediaRef.current.kill();
        matchMediaRef.current = null;
      }
    };
  };

  useScrollTriggerAfterPreloader(initScrollTriggers);

  return (
    <section className="featured" id="ai-characters">
      <div className="container-fluid">
        <div className="aiText">
          <h1 ref={aiTextRef}>Ai Characters</h1>
        </div>
        <div className="justify-content-center gy-4 row">
          <div ref={bela} className="col-md-6 col-lg-4 col-6 col-xl-custom-5">
            <h3 className="text-center gallery-headings">Bela Dimitrescu</h3>
            <div ref={bela} className="featured-item bela-ai">
              <Image
                ref={bela}
                alt="Bela Dimitrescu"
                src={BelaAI}
                className="w-100 h-100 img-fluid"
                loading="lazy"
              />
              <div
                ref={bela}
                className="align-items-center d-flex justify-content-center featured-links"
              >
                <a
                  ref={bela}
                  href="https://character.ai/chat/IU5Cjbh1EBJclR_rDCNowDvI3oIbaGo74OQri986SGg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bela-ai-2"
                >
                  <Image
                    ref={bela}
                    alt="Bela Dimitrescu"
                    src={BelaAI}
                    className="w-100 h-100 img-fluid"
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
          </div>
          <div
            ref={cassandra}
            className="col-md-6 col-lg-4 col-6 col-xl-custom-5"
          >
            <h3 ref={cassandra} className="text-center gallery-headings">
              Cassandra Dimitrescu
            </h3>
            <div ref={cassandra} className="featured-item cassandra-ai">
              <Image
                ref={cassandra}
                alt="Cassandra Dimitrescu"
                src={CassandraAI}
                className="w-100 h-100 img-fluid"
                loading="lazy"
              />
              <div className="align-items-center d-flex justify-content-center featured-links">
                <a
                  ref={cassandra}
                  href="https://character.ai/chat/4K9T99wNTybV4msF2OIaEhnQSRugry-MgEeIXAR9oUg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    ref={cassandra}
                    alt="Cassandra Dimitrescu"
                    src={CassandraAI}
                    className="w-100 h-100 img-fluid"
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
          </div>
          <div
            ref={daniela}
            className="col-md-6 col-lg-4 col-6 col-xl-custom-5"
          >
            <h3 ref={daniela} className="text-center gallery-headings">
              Daniela Dimitrescu
            </h3>
            <div ref={daniela} className="featured-item daniela-ai">
              <Image
                ref={daniela}
                alt="Daniela Dimitrescu"
                src={DanielaAI}
                className="w-100 h-100 img-fluid"
                loading="lazy"
              />
              <div className="align-items-center d-flex justify-content-center featured-links">
                <a
                  ref={daniela}
                  href="https://character.ai/chat/x1H1Cckco1_bkthC8xd7dVvF7HSURkeguYp-wrv_Ajg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    ref={daniela}
                    alt="Daniela Dimitrescu"
                    src={DanielaAI}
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

export default AiCharacters;
