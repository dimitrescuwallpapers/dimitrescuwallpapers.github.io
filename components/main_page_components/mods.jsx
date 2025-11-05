"use client";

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
import { useScrollTriggerAfterPreloader } from "@/hooks/useScrollTriggerAfterPreloader";
gsap.registerPlugin(ScrollTrigger);
const ModsSection = () => {
  const modstextRef = useRef(null);
  const empressdaughters = useRef(null);
  const elegantdaughters = useRef(null);
  const demonicdaughters = useRef(null);
  const ghostlydaughers = useRef(null);
  const longhairsfordaughters = useRef(null);
  const enchanteddaughters = useRef(null);
  const scythefordaughters = useRef(null);
  const belaOverCassandraAndDaniela = useRef(null);
  const cassandraOverBelaAndDaniela = useRef(null);
  const danielaOverBelaAndCassandra = useRef(null);
  const scrollTriggerInstances = useRef([]);

  const initScrollTriggers = () => {
    const textTrigger = gsap.to(modstextRef.current, {
      x: "231%",
      scrollTrigger: {
        trigger: ".modsText",
        start: "top 100%",
        end: "top -150%",
        scrub: 2,
        invalidateOnRefresh: true,
      },
    });
    scrollTriggerInstances.current.push(textTrigger.scrollTrigger);

    const item1 = gsap.from(empressdaughters.current, {
      x: "-100%",
      y: "-350",
      scale: 0.5,
      duration: 1,
      scrollTrigger: {
        trigger: empressdaughters.current,
        start: "top 100%",
        end: "top 0",
        scrub: 2,
        invalidateOnRefresh: true,
      },
    });
    scrollTriggerInstances.current.push(item1.scrollTrigger);

    const item2 = gsap.from(elegantdaughters.current, {
      x: "100%",
      y: "-350",
      scale: 0.5,
      duration: 1,
      scrollTrigger: {
        trigger: elegantdaughters.current,
        start: "top 100%",
        end: "top 0",
        scrub: 2,
        invalidateOnRefresh: true,
      },
    });
    scrollTriggerInstances.current.push(item2.scrollTrigger);

    const item3 = gsap.from(demonicdaughters.current, {
      x: "-100%",
      y: "350",
      scale: 0.5,
      duration: 1,
      scrollTrigger: {
        trigger: demonicdaughters.current,
        start: "top 200%",
        end: "top 80%",
        scrub: 2,
        invalidateOnRefresh: true,
      },
    });
    scrollTriggerInstances.current.push(item3.scrollTrigger);

    const item4 = gsap.from(ghostlydaughers.current, {
      x: "100%",
      y: "350",
      scale: 0.5,
      duration: 1,
      scrollTrigger: {
        trigger: ghostlydaughers.current,
        start: "top 200%",
        end: "top 80%",
        scrub: 2,
        invalidateOnRefresh: true,
      },
    });
    scrollTriggerInstances.current.push(item4.scrollTrigger);

    const item5 = gsap.from(longhairsfordaughters.current, {
      x: "-100%",
      y: "350",
      scale: 0.5,
      duration: 1,
      scrollTrigger: {
        trigger: longhairsfordaughters.current,
        start: "top 200%",
        end: "top 80%",
        scrub: 2,
        invalidateOnRefresh: true,
      },
    });
    scrollTriggerInstances.current.push(item5.scrollTrigger);

    const item6 = gsap.from(enchanteddaughters.current, {
      x: "100%",
      y: "350",
      scale: 0.5,
      duration: 1,
      scrollTrigger: {
        trigger: enchanteddaughters.current,
        start: "top 200%",
        end: "top 80%",
        scrub: 2,
        invalidateOnRefresh: true,
      },
    });
    scrollTriggerInstances.current.push(item6.scrollTrigger);

    const item7 = gsap.from(scythefordaughters.current, {
      x: "-100%",
      y: "350",
      scale: 0.5,
      duration: 1,
      scrollTrigger: {
        trigger: scythefordaughters.current,
        start: "top 200%",
        end: "top 80%",
        scrub: 2,
        invalidateOnRefresh: true,
      },
    });
    scrollTriggerInstances.current.push(item7.scrollTrigger);

    const item8 = gsap.from(belaOverCassandraAndDaniela.current, {
      x: "100%",
      y: "350",
      scale: 0.5,
      duration: 1,
      scrollTrigger: {
        trigger: belaOverCassandraAndDaniela.current,
        start: "top 200%",
        end: "top 80%",
        scrub: 2,
        invalidateOnRefresh: true,
      },
    });
    scrollTriggerInstances.current.push(item8.scrollTrigger);

    const item9 = gsap.from(cassandraOverBelaAndDaniela.current, {
      x: "-100%",
      y: "350",
      scale: 0.5,
      duration: 1,
      scrollTrigger: {
        trigger: cassandraOverBelaAndDaniela.current,
        start: "top 200%",
        end: "top 80%",
        scrub: 2,
        invalidateOnRefresh: true,
      },
    });
    scrollTriggerInstances.current.push(item9.scrollTrigger);

    const item10 = gsap.from(danielaOverBelaAndCassandra.current, {
      x: "100%",
      y: "350",
      scale: 0.5,
      duration: 1,
      scrollTrigger: {
        trigger: danielaOverBelaAndCassandra.current,
        start: "top 200%",
        end: "top 80%",
        scrub: 2,
        invalidateOnRefresh: true,
      },
    });
    scrollTriggerInstances.current.push(item10.scrollTrigger);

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
    <section id="mods" className="featured">
      <div className="container-fluid">
        <div className="modsText">
          <h1 ref={modstextRef}>My Mods</h1>
        </div>
        <div className="row gy-4 justify-content-center">
          <div ref={empressdaughters} className="col-xl-5 col-lg-6 col-md-6">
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
          <div ref={elegantdaughters} className="col-xl-5 col-lg-6 col-md-6">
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
          <div ref={demonicdaughters} className="col-xl-5 col-lg-6 col-md-6">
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
          <div ref={ghostlydaughers} className="col-xl-5 col-lg-6 col-md-6">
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
          <div
            ref={longhairsfordaughters}
            className="col-xl-5 col-lg-6 col-md-6"
          >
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
          <div ref={enchanteddaughters} className="col-xl-5 col-lg-6 col-md-6">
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
          <div ref={scythefordaughters} className="col-xl-5 col-lg-6 col-md-6">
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
          <div
            ref={belaOverCassandraAndDaniela}
            className="col-xl-5 col-lg-6 col-md-6"
          >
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
          <div
            ref={cassandraOverBelaAndDaniela}
            className="col-xl-5 col-lg-6 col-md-6"
          >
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
          <div
            ref={danielaOverBelaAndCassandra}
            className="col-xl-5 col-lg-6 col-md-6"
          >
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
