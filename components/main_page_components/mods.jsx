"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import EmpressDaughters from "@/img/mods/empress-daughters.webp";
import ElegantDaughters from "@/img/mods/elegant-daughters.webp";
import DemonicDaughters from "@/img/mods/demonic-daughters.webp";
import ScytheForDaughters from "@/img/mods/scythe-for-daughters.webp";
import GhostlyDaughters from "@/img/mods/ghostly-daughters.webp";
import LongHairsForDaughters from "@/img/mods/long-hairs-for-daughters.webp";
import EnchantedDaughters from "@/img/mods/enchanted-daughters.webp";
import BelaDimitrescuOverCassandraAndDaniela from "@/img/mods/bela-dimitrescu-over-cassandra-and-daniela.webp";
import CassandraDimitrescuOverBelaAndDaniela from "@/img/mods/cassandra-dimitrescu-over-bela-and-daniela.webp";
import DanielaDimitrescuOverBelaAndCassandra from "@/img/mods/daniela-dimitrescu-over-bela-and-cassandra.webp";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);
const ModsSection = () => {
  const modstextRef = useRef(null);

  useGSAP(() => {
    gsap.to(modstextRef.current, {
      x: "231%",
      scrollTrigger: {
        trigger: ".modsText",
        start: "top 100%",
        end: "top -150%",
        scrub: 2,
      },
    });
  });

  return (
    <section id="mods" className="featured">
      <div className="container-fluid">
        <div className="modsText">
          <h1 ref={modstextRef}>My Mods</h1>
        </div>
        <div className="row gy-4 justify-content-center">
          <div className="col-xl-5 col-lg-6 col-md-6">
            <h3 className="text-center gallery-headings">Empress Daughters</h3>
            <div className="featured-item">
              <Image
                src={EmpressDaughters}
                loading="lazy"
                className="img-fluid w-100 h-100"
                alt="Empress Daughters"
              />
              <div className="featured-links d-flex align-items-center justify-content-center">
                <a
                  href="https://www.nexusmods.com/residentevilvillage/mods/390"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src={EmpressDaughters}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Empress Daughters"
                  />
                </a>
              </div>
            </div>
          </div>
          <div className="col-xl-5 col-lg-6 col-md-6">
            <h3 className="text-center gallery-headings">Elegant Daughters</h3>
            <div className="featured-item">
              <Image
                src={ElegantDaughters}
                loading="lazy"
                className="img-fluid w-100 h-100"
                alt="Elegant Daughters"
              />
              <div className="featured-links d-flex align-items-center justify-content-center">
                <a
                  href="https://www.nexusmods.com/residentevilvillage/mods/386"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src={ElegantDaughters}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Elegant Daughters"
                  />
                </a>
              </div>
            </div>
          </div>
          <div className="col-xl-5 col-lg-6 col-md-6">
            <h3 className="text-center gallery-headings">Demonic Daughters</h3>
            <div className="featured-item">
              <Image
                src={DemonicDaughters}
                loading="lazy"
                className="img-fluid w-100 h-100"
                alt="Demonic Daughters"
              />
              <div className="featured-links d-flex align-items-center justify-content-center">
                <a
                  href="https://www.nexusmods.com/residentevilvillage/mods/385"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src={DemonicDaughters}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Demonic Daughters"
                  />
                </a>
              </div>
            </div>
          </div>
          <div className="col-xl-5 col-lg-6 col-md-6">
            <h3 className="text-center gallery-headings">Ghostly Daughters</h3>
            <div className="featured-item">
              <Image
                src={GhostlyDaughters}
                loading="lazy"
                className="img-fluid w-100 h-100"
                alt="Ghostly Daughters"
              />
              <div className="featured-links d-flex align-items-center justify-content-center">
                <a
                  href="https://www.nexusmods.com/residentevilvillage/mods/459"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src={GhostlyDaughters}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Ghostly Daughters"
                  />
                </a>
              </div>
            </div>
          </div>
          <div className="col-xl-5 col-lg-6 col-md-6">
            <h3 className="text-center gallery-headings">
              Long Hairs For Daughters
            </h3>
            <div className="featured-item">
              <Image
                src={LongHairsForDaughters}
                loading="lazy"
                className="img-fluid w-100 h-100"
                alt="Long Hairs For Daughters"
              />
              <div className="featured-links d-flex align-items-center justify-content-center">
                <a
                  href="https://drive.google.com/file/d/1MF8Z1LqRTX5CFFiWciaMdxBNRL69KdXU/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src={LongHairsForDaughters}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Long Hairs For Daughters"
                  />
                </a>
              </div>
            </div>
          </div>
          <div className="col-xl-5 col-lg-6 col-md-6">
            <h3 className="text-center gallery-headings">
              Enchanted Daughters
            </h3>
            <div className="featured-item">
              <Image
                src={EnchantedDaughters}
                loading="lazy"
                className="img-fluid w-100 h-100"
                alt="Enchanted Daughters"
              />
              <div className="featured-links d-flex align-items-center justify-content-center">
                <a
                  href="https://www.nexusmods.com/residentevilvillage/mods/448"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src={EnchantedDaughters}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Enchanted Daughters"
                  />
                </a>
              </div>
            </div>
          </div>
          <div className="col-xl-5 col-lg-6 col-md-6">
            <h3 className="text-center gallery-headings">
              Scythe For Daughters
            </h3>
            <div className="featured-item">
              <Image
                src={ScytheForDaughters}
                loading="lazy"
                className="img-fluid w-100 h-100"
                alt="Scythe For Daughters"
              />
              <div className="featured-links d-flex align-items-center justify-content-center">
                <a
                  href="https://www.nexusmods.com/residentevilvillage/mods/393"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src={ScytheForDaughters}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Scythe For Daughters"
                  />
                </a>
              </div>
            </div>
          </div>
          <div className="col-xl-5 col-lg-6 col-md-6">
            <h3 className="text-center gallery-headings">
              Bela Dimitrescu Over Cassandra And Daniela
            </h3>
            <div className="featured-item">
              <Image
                src={BelaDimitrescuOverCassandraAndDaniela}
                loading="lazy"
                className="img-fluid w-100 h-100"
                alt="Bela Dimitrescu Over Cassandra And Daniela"
              />
              <div className="featured-links d-flex align-items-center justify-content-center">
                <a
                  href="https://www.nexusmods.com/residentevilvillage/mods/453"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src={BelaDimitrescuOverCassandraAndDaniela}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Bela Dimitrescu Over Cassandra And Daniela"
                  />
                </a>
              </div>
            </div>
          </div>
          <div className="col-xl-5 col-lg-6 col-md-6">
            <h3 className="text-center gallery-headings">
              Cassandra Dimitrescu Over Bela And Daniela
            </h3>
            <div className="featured-item">
              <Image
                src={CassandraDimitrescuOverBelaAndDaniela}
                loading="lazy"
                className="img-fluid w-100 h-100"
                alt="Cassandra Dimitrescu Over Bela And Daniela"
              />
              <div className="featured-links d-flex align-items-center justify-content-center">
                <a
                  href="https://www.nexusmods.com/residentevilvillage/mods/454"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src={CassandraDimitrescuOverBelaAndDaniela}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Cassandra Dimitrescu Over Bela And Daniela"
                  />
                </a>
              </div>
            </div>
          </div>
          <div className="col-xl-5 col-lg-6 col-md-6">
            <h3 className="text-center gallery-headings">
              Daniela Dimitrescu Over Bela And Cassandra
            </h3>
            <div className="featured-item">
              <Image
                src={DanielaDimitrescuOverBelaAndCassandra}
                loading="lazy"
                className="img-fluid w-100 h-100"
                alt="Daniela Dimitrescu Over Bela And Cassandra"
              />
              <div className="featured-links d-flex align-items-center justify-content-center">
                <a
                  href="https://www.nexusmods.com/residentevilvillage/mods/455"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src={DanielaDimitrescuOverBelaAndCassandra}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Daniela Dimitrescu Over Bela And Cassandra"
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

export default ModsSection;
