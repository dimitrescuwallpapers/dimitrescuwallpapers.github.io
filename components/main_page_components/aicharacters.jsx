"use client"

import React from 'react'
import Link from "next/link";
import Image from "next/image";
import BelaAI from "@/img/ai-characters/Bela-Dimitrescu.webp";
import CassandraAI from "@/img/ai-characters/Cassandra-Dimitrescu.webp";
import DanielaAI from "@/img/ai-characters/Daniela-Dimitrescu.webp";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);
const AiCharacters = () => {
  const aiTextRef = useRef(null);

  useGSAP(() => {
    gsap.to(aiTextRef.current, {
      x: "157%",
      scrollTrigger: {
        trigger: ".aiText",
        start: "top 100%",
        end: "top -150%",
        scrub: 2,
      },
    });
  });

  return (
    <section className="featured" id="ai-characters">
      <div className="container-fluid">
        <div className="aiText">
          <h1 ref={aiTextRef}>Ai Characters</h1>
        </div>
        <div className="justify-content-center gy-4 row">
          <div className="col-md-6 col-lg-4 col-6 col-xl-custom-5">
            <h3 className="text-center gallery-headings">Bela Dimitrescu</h3>
            <div className="featured-item bela-ai">
              <Image
                alt="Bela Dimitrescu"
                src={BelaAI}
                className="w-100 h-100 img-fluid"
                loading="lazy"
              />
              <div className="align-items-center d-flex justify-content-center featured-links">
                <a
                  href="https://character.ai/chat/IU5Cjbh1EBJclR_rDCNowDvI3oIbaGo74OQri986SGg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    alt="Bela Dimitrescu"
                    src={BelaAI}
                    className="w-100 h-100 img-fluid"
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-4 col-6 col-xl-custom-5">
            <h3 className="text-center gallery-headings">
              Cassandra Dimitrescu
            </h3>
            <div className="featured-item">
              <Image
                alt="Cassandra Dimitrescu"
                src={CassandraAI}
                className="w-100 h-100 img-fluid"
                loading="lazy"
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
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-4 col-6 col-xl-custom-5">
            <h3 className="text-center gallery-headings">Daniela Dimitrescu</h3>
            <div className="featured-item">
              <Image
                alt="Daniela Dimitrescu"
                src={DanielaAI}
                className="w-100 h-100 img-fluid"
                loading="lazy"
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
}

export default AiCharacters
