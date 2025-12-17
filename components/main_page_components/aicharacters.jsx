"use client";

import Image from "next/image";
import BelaAI from "@/img/ai-characters/Bela-Dimitrescu.webp";
import CassandraAI from "@/img/ai-characters/Cassandra-Dimitrescu.webp";
import DanielaAI from "@/img/ai-characters/Daniela-Dimitrescu.webp";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useCallback } from "react";
import { useScrollTriggerAfterPreloader } from "@/hooks/useScrollTriggerAfterPreloader";

gsap.registerPlugin(ScrollTrigger);

const AiCharacters = () => {
  const aiTextRef = useRef(null);
  const belaRef = useRef(null);
  const cassandraRef = useRef(null);
  const danielaRef = useRef(null);
  const matchMediaRef = useRef(null);

  const initScrollTriggers = useCallback(() => {
    const ctx = gsap.context(() => {
      gsap.to(aiTextRef.current, {
        x: "157%",
        ease: "none",
        scrollTrigger: {
          trigger: ".aiText",
          start: "top 100%",
          end: "top -150%",
          scrub: 2,
        },
      });

      const mm = gsap.matchMedia();
      matchMediaRef.current = mm;

      // Desktop animations
      mm.add("(min-width: 992px)", () => {
        const desktopItems = [
          { ref: belaRef, trigger: ".bela-ai" },
          { ref: cassandraRef, trigger: ".cassandra-ai" },
          { ref: danielaRef, trigger: ".daniela-ai" },
        ];

        desktopItems.forEach(({ ref, trigger }) => {
          gsap.fromTo(
            ref.current,
            { scale: 0.5 },
            {
              scale: 1,
              ease: "power1.out",
              scrollTrigger: {
                trigger,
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
        gsap.fromTo(
          belaRef.current,
          { scale: 0.3 },
          {
            scale: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".bela-ai",
              start: "top 95%",
              end: "top 60%",
              scrub: 5,
            },
          }
        );

        gsap.fromTo(
          cassandraRef.current,
          { scale: 0.3 },
          {
            scale: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".cassandra-ai",
              start: "top 95%",
              end: "top 60%",
              scrub: 5,
            },
          }
        );

        gsap.fromTo(
          danielaRef.current,
          { scale: 0.3 },
          {
            scale: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".daniela-ai",
              start: "top 100%",
              end: "top 90%",
              scrub: 5,
            },
          }
        );
      });
    });

    return () => {
      ctx.revert();
    };
  }, []);

  useScrollTriggerAfterPreloader(initScrollTriggers);

  return (
    <section className="featured" id="ai-characters">
      <div className="container-fluid">
        <div className="aiText">
          <h1 ref={aiTextRef}>Ai Characters</h1>
        </div>
        <div className="justify-content-center gy-4 row">
          <div
            ref={belaRef}
            className="col-md-6 col-lg-4 col-6 col-xl-custom-5"
          >
            <h3 className="text-center gallery-headings">Bela Dimitrescu</h3>
            <div className="featured-item bela-ai">
              <Image
                alt="Bela Dimitrescu"
                src={BelaAI}
                className="w-100 h-100 img-fluid"
              />
              <div className="align-items-center d-flex justify-content-center featured-links">
                <a
                  href="https://character.ai/chat/IU5Cjbh1EBJclR_rDCNowDvI3oIbaGo74OQri986SGg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bela-ai-2"
                >
                  <Image
                    alt="Bela Dimitrescu"
                    src={BelaAI}
                    className="w-100 h-100 img-fluid"
                  />
                </a>
              </div>
            </div>
          </div>
          <div
            ref={cassandraRef}
            className="col-md-6 col-lg-4 col-6 col-xl-custom-5"
          >
            <h3 className="text-center gallery-headings">
              Cassandra Dimitrescu
            </h3>
            <div className="featured-item cassandra-ai">
              <Image
                alt="Cassandra Dimitrescu"
                src={CassandraAI}
                className="w-100 h-100 img-fluid"
              />
              <div className="align-items-center d-flex justify-content-center featured-links">
                <a
                  href="https://character.ai/chat/4K9T99wNTybV4msF2OIaEhnQSRugry-MgEeIXAR9oUg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    alt="Cassandra Dimitrescu"
                    src={CassandraAI}
                    className="w-100 h-100 img-fluid"
                  />
                </a>
              </div>
            </div>
          </div>
          <div
            ref={danielaRef}
            className="col-md-6 col-lg-4 col-6 col-xl-custom-5"
          >
            <h3 className="text-center gallery-headings">Daniela Dimitrescu</h3>
            <div className="featured-item daniela-ai">
              <Image
                alt="Daniela Dimitrescu"
                src={DanielaAI}
                className="w-100 h-100 img-fluid"
              />
              <div className="align-items-center d-flex justify-content-center featured-links">
                <a
                  href="https://character.ai/chat/x1H1Cckco1_bkthC8xd7dVvF7HSURkeguYp-wrv_Ajg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    alt="Daniela Dimitrescu"
                    src={DanielaAI}
                    className="w-100 h-100 img-fluid"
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
