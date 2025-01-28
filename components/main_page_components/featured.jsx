"use client";

import React from "react";
import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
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
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

const FeaturedSection = () => {
  useEffect(() => {
    let elements = document.querySelectorAll(".exploretext");

    elements.forEach((element) => {
      let innerText = element.getAttribute("data-text") || element.innerText;
      element.setAttribute("data-text", innerText);
      element.innerHTML = "";

      let textContainer = document.createElement("div");
      textContainer.classList.add("block");

      for (let letter of innerText) {
        let span = document.createElement("span");
        span.innerText = letter.trim() === "" ? "\xa0" : letter;
        span.classList.add("letter");
        textContainer.appendChild(span);
      }

      element.appendChild(textContainer);
      element.appendChild(textContainer.cloneNode(true));
    });

    let mq = gsap.matchMedia();

    gsap.fromTo(
      ".exploretext .letter",
      { y: "0%" },
      {
        y: "-100%",
        duration: 0.6,
        ease: "cubic-bezier(0.76, 0, 0.024, 1)",
        stagger: 0.03,
        scrollTrigger: {
          trigger: ".textcontainer",
          start: "top 65%",
          end: "top 65%",
          toggleActions: "play none none none",
          scrub: true,
        },
      }
    );

    mq.add("(max-width: 991px)", () => {
      gsap.fromTo(
        ".exploretext .letter",
        { y: "0%" },
        {
          y: "-100%",
          duration: 0.6,
          ease: "cubic-bezier(0.76, 0, 0.024, 1)",
          stagger: 0.03,
          scrollTrigger: {
            trigger: ".textcontainer",
            start: "top 5%",
            end: "top 5%",
            toggleActions: "play none none none",
            scrub: true,
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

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

  let mm = gsap.matchMedia();

  useGSAP(() => {
    gsap.to(featuredtextRef.current, {
      x: "190%",
      scrollTrigger: {
        trigger: ".featuredText",
        start: "top 100%",
        end: "top -150%",
        scrub: 2,
      },
    });

    // Bela

    mm.add("(min-width: 991px)", () => {
      gsap.from(bela1.current, {
        x: "-60%",
        y: "-2%",
        duration: 0.1,
        ease: "power1.out",
        scrollTrigger: {
          trigger: bela1.current,
          start: "top 100%",
          end: "top 0%",
          scrub: 1,
        },
      });
    });

    mm.add("(min-width: 991px)", () => {
      gsap.from(bela2.current, {
        x: "-60%",
        y: "-2%",
        duration: 0.1,
        ease: "power1.out",
        scrollTrigger: {
          trigger: bela2.current,
          start: "top 100%",
          end: "top 0%",
          scrub: 1,
        },
      });
    });

    mm.add("(min-width: 991px)", () => {
      gsap.from(bela3.current, {
        x: "-60%",
        y: "-2%",
        duration: 0.1,
        ease: "power1.out",
        scrollTrigger: {
          trigger: bela3.current,
          start: "top 100%",
          end: "top 0%",
          scrub: 1,
        },
      });
    });

    mm.add("(min-width: 991px)", () => {
      gsap.from(bela4.current, {
        x: "-60%",
        y: "-2%",
        duration: 0.1,
        ease: "power1.out",
        scrollTrigger: {
          trigger: bela4.current,
          start: "top 100%",
          end: "top 0%",
          scrub: 1,
        },
      });
    });

    mm.add("(min-width: 991px)", () => {
      gsap.from(bela5.current, {
        x: "-60%",
        y: "-2%",
        duration: 0.1,
        ease: "power1.out",
        scrollTrigger: {
          trigger: bela5.current,
          start: "top 100%",
          end: "top 0%",
          scrub: 1,
        },
      });
    });

    // Bela Mobile

    mm.add("(max-width: 991px)", () => {
      gsap.from(bela1.current, {
        x: "-100%",
        y: "-10%",
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: bela1.current,
          start: "top 100%",
          end: "top -10%",
          scrub: 2,
        },
      });
    });

    mm.add("(max-width: 991px)", () => {
      gsap.from(bela2.current, {
        x: "-100%",
        y: "-10%",
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: bela2.current,
          start: "top 100%",
          end: "top -10%",
          scrub: 2,
        },
      });
    });

    mm.add("(max-width: 991px)", () => {
      gsap.from(bela3.current, {
        x: "-100%",
        y: "-10%",
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: bela3.current,
          start: "top 100%",
          end: "top -10%",
          scrub: 2,
        },
      });
    });

    mm.add("(max-width: 991px)", () => {
      gsap.from(bela4.current, {
        x: "-100%",
        y: "-10%",
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: bela4.current,
          start: "top 100%",
          end: "top -10%",
          scrub: 2,
        },
      });
    });

    mm.add("(max-width: 991px)", () => {
      gsap.from(bela5.current, {
        x: "-100%",
        y: "-10%",
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: bela5.current,
          start: "top 100%",
          end: "top -10%",
          scrub: 2,
        },
      });
    });

    // Cassandra

    mm.add("(min-width: 991px)", () => {
      gsap.from(cassandra1.current, {
        y: "2%",
        duration: 0.1,
        ease: "power1.out",
        scrollTrigger: {
          trigger: cassandra1.current,
          start: "top 100%",
          end: "top 0%",
          scrub: 1,
        },
      });
    });

    mm.add("(min-width: 991px)", () => {
      gsap.from(cassandra2.current, {
        y: "9%",
        duration: 0.1,
        ease: "power1.out",
        scrollTrigger: {
          trigger: cassandra2.current,
          start: "top 100%",
          end: "top 0%",
          scrub: 1,
        },
      });
    });

    mm.add("(min-width: 991px)", () => {
      gsap.from(cassandra3.current, {
        y: "9%",
        duration: 0.1,
        ease: "power1.out",
        scrollTrigger: {
          trigger: cassandra3.current,
          start: "top 100%",
          end: "top 0%",
          scrub: 1,
        },
      });
    });

    mm.add("(min-width: 991px)", () => {
      gsap.from(cassandra4.current, {
        y: "9%",
        duration: 0.1,
        ease: "power1.out",
        scrollTrigger: {
          trigger: cassandra4.current,
          start: "top 100%",
          end: "top 0%",
          scrub: 1,
        },
      });
    });

    mm.add("(min-width: 991px)", () => {
      gsap.from(cassandra5.current, {
        y: "9%",
        duration: 0.1,
        ease: "power1.out",
        scrollTrigger: {
          trigger: cassandra5.current,
          start: "top 100%",
          end: "top 0%",
          scrub: 1,
        },
      });
    });

    // Cassandra Mobile

    mm.add("(max-width: 991px)", () => {
      gsap.from(cassandra1.current, {
        x: "100%",
        y: "-10%",
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cassandra1.current,
          start: "top 100%",
          end: "top -10%",
          scrub: 2,
        },
      });
    });

    mm.add("(max-width: 991px)", () => {
      gsap.from(cassandra2.current, {
        x: "100%",
        y: "-10%",
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cassandra2.current,
          start: "top 100%",
          end: "top -10%",
          scrub: 2,
        },
      });
    });

    mm.add("(max-width: 991px)", () => {
      gsap.from(cassandra3.current, {
        x: "100%",
        y: "-10%",
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cassandra3.current,
          start: "top 100%",
          end: "top -10%",
          scrub: 2,
        },
      });
    });

    mm.add("(max-width: 991px)", () => {
      gsap.from(cassandra4.current, {
        x: "100%",
        y: "-10%",
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cassandra4.current,
          start: "top 100%",
          end: "top -10%",
          scrub: 2,
        },
      });
    });

    mm.add("(max-width: 991px)", () => {
      gsap.from(cassandra5.current, {
        x: "100%",
        y: "-10%",
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cassandra5.current,
          start: "top 100%",
          end: "top -10%",
          scrub: 2,
        },
      });
    });

    // Daniela

    mm.add("(min-width: 991px)", () => {
      gsap.from(daniela1.current, {
        x: "60%",
        y: "-2%",
        duration: 0.1,
        ease: "power1.out",
        scrollTrigger: {
          trigger: daniela1.current,
          start: "top 100%",
          end: "top 0%",
          scrub: 1,
        },
      });
    });

    mm.add("(min-width: 991px)", () => {
      gsap.from(daniela2.current, {
        x: "60%",
        y: "-2%",
        duration: 0.1,
        ease: "power1.out",
        scrollTrigger: {
          trigger: daniela2.current,
          start: "top 100%",
          end: "top 0%",
          scrub: 1,
        },
      });
    });

    mm.add("(min-width: 991px)", () => {
      gsap.from(daniela3.current, {
        x: "60%",
        y: "-2%",
        duration: 0.1,
        ease: "power1.out",
        scrollTrigger: {
          trigger: daniela3.current,
          start: "top 100%",
          end: "top 0%",
          scrub: 1,
        },
      });
    });

    mm.add("(min-width: 991px)", () => {
      gsap.from(daniela4.current, {
        x: "60%",
        y: "-2%",
        duration: 0.1,
        ease: "power1.out",
        scrollTrigger: {
          trigger: daniela4.current,
          start: "top 100%",
          end: "top 0%",
          scrub: 1,
        },
      });
    });

    mm.add("(min-width: 991px)", () => {
      gsap.from(daniela5.current, {
        x: "60%",
        y: "-2%",
        duration: 0.1,
        ease: "power1.out",
        scrollTrigger: {
          trigger: daniela5.current,
          start: "top 100%",
          end: "top 0%",
          scrub: 1,
        },
      });
    });

    // Daniela Mobile

    mm.add("(max-width: 991px)", () => {
      gsap.from(daniela1.current, {
        y: "10%",
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: daniela1.current,
          start: "top 100%",
          end: "top -10%",
          scrub: 2,
        },
      });
    });

    mm.add("(max-width: 991px)", () => {
      gsap.from(daniela2.current, {
        y: "15%",
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: daniela2.current,
          start: "top 100%",
          end: "top -10%",
          scrub: 2,
        },
      });
    });

    mm.add("(max-width: 991px)", () => {
      gsap.from(daniela3.current, {
        y: "15%",
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: daniela3.current,
          start: "top 100%",
          end: "top -10%",
          scrub: 2,
        },
      });
    });

    mm.add("(max-width: 991px)", () => {
      gsap.from(daniela4.current, {
        y: "15%",
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: daniela4.current,
          start: "top 100%",
          end: "top -10%",
          scrub: 2,
        },
      });
    });

    mm.add("(max-width: 991px)", () => {
      gsap.from(daniela5.current, {
        y: "15%",
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: daniela5.current,
          start: "top 100%",
          end: "top -10%",
          scrub: 2,
        },
      });
    });
  });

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
                  loading="lazy"
                  className="img-fluid w-100 h-100"
                  alt="Bela Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <Link href="/gallery/bela-dimitrescu/portraits/hoody/black-dress">
                    <Image
                      src={Bela1}
                      loading="lazy"
                      className="img-fluid w-100 h-100"
                      alt="Bela Dimitrescu"
                    />
                  </Link>
                </div>
              </div>
              <div ref={bela2} className="featured-item mt-3">
                <Image
                  src={Bela2}
                  loading="lazy"
                  className="img-fluid w-100 h-100"
                  alt="Bela Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <Link href="/gallery/bela-dimitrescu/portraits/long-hairs/black-dress-blonde">
                    <Image
                      src={Bela2}
                      loading="lazy"
                      className="img-fluid w-100 h-100"
                      alt="Bela Dimitrescu"
                    />
                  </Link>
                </div>
              </div>
              <div ref={bela3} className="featured-item mt-3">
                <Image
                  src={Bela3}
                  loading="lazy"
                  className="img-fluid w-100 h-100"
                  alt="Bela Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <Link href="/gallery/bela-dimitrescu/portraits/long-hairs/white-dress-blonde">
                    <Image
                      src={Bela3}
                      loading="lazy"
                      className="img-fluid w-100 h-100"
                      alt="Bela Dimitrescu"
                    />
                  </Link>
                </div>
              </div>
              <div ref={bela4} className="featured-item mt-3">
                <Image
                  src={Bela4}
                  loading="lazy"
                  className="img-fluid w-100 h-100"
                  alt="Bela Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <Link href="/gallery/bela-dimitrescu/edited/white-dress">
                    <Image
                      src={Bela4}
                      loading="lazy"
                      className="img-fluid w-100 h-100"
                      alt="Bela Dimitrescu"
                    />
                  </Link>
                </div>
              </div>
              <div ref={bela5} className="featured-item mt-3">
                <Image
                  src={Bela5}
                  loading="lazy"
                  className="img-fluid w-100 h-100"
                  alt="Bela Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <Link href="/gallery/bela-dimitrescu/portraits/hoody/mix">
                    <Image
                      src={Bela5}
                      loading="lazy"
                      className="img-fluid w-100 h-100"
                      alt="Bela Dimitrescu"
                    />
                  </Link>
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
                  loading="lazy"
                  className="img-fluid w-100 h-100"
                  alt="Cassandra Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <Link href="/gallery/cassandra-dimitrescu/portraits/hoody/black-dress">
                    <Image
                      src={Cassandra1}
                      loading="lazy"
                      className="img-fluid w-100 h-100"
                      alt="Cassandra Dimitrescu"
                    />
                  </Link>
                </div>
              </div>
              <div ref={cassandra2} className="featured-item mt-3">
                <Image
                  src={Cassandra2}
                  loading="lazy"
                  className="img-fluid w-100 h-100"
                  alt="Cassandra Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <Link href="/gallery/cassandra-dimitrescu/portraits/long-hairs/black-dress-brunette">
                    <Image
                      src={Cassandra2}
                      loading="lazy"
                      className="img-fluid w-100 h-100"
                      alt="Cassandra Dimitrescu"
                    />
                  </Link>
                </div>
              </div>
              <div ref={cassandra3} className="featured-item mt-3">
                <Image
                  src={Cassandra3}
                  loading="lazy"
                  className="img-fluid w-100 h-100"
                  alt="Cassandra Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <Link href="/gallery/cassandra-dimitrescu/portraits/long-hairs/white-dress-brunette">
                    <Image
                      src={Cassandra3}
                      loading="lazy"
                      className="img-fluid w-100 h-100"
                      alt="Cassandra Dimitrescu"
                    />
                  </Link>
                </div>
              </div>
              <div ref={cassandra4} className="featured-item mt-3">
                <Image
                  src={Cassandra4}
                  loading="lazy"
                  className="img-fluid w-100 h-100"
                  alt="Cassandra Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <Link href="/gallery/cassandra-dimitrescu/edited/white-dress">
                    <Image
                      src={Cassandra4}
                      loading="lazy"
                      className="img-fluid w-100 h-100"
                      alt="Cassandra Dimitrescu"
                    />
                  </Link>
                </div>
              </div>
              <div ref={cassandra5} className="featured-item mt-3">
                <Image
                  src={Cassandra5}
                  loading="lazy"
                  className="img-fluid w-100 h-100"
                  alt="Cassandra Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <Link href="/gallery/cassandra-dimitrescu/portraits/hoody/mix">
                    <Image
                      src={Cassandra5}
                      loading="lazy"
                      className="img-fluid w-100 h-100"
                      alt="Cassandra Dimitrescu"
                    />
                  </Link>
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
                  loading="lazy"
                  className="img-fluid w-100 h-100"
                  alt="Daniela Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <Link href="/gallery/daniela-dimitrescu/portraits/hoody/black-dress">
                    <Image
                      src={Daniela1}
                      loading="lazy"
                      className="img-fluid w-100 h-100"
                      alt="Daniela Dimitrescu"
                    />
                  </Link>
                </div>
              </div>
              <div ref={daniela2} className="featured-item mt-3">
                <Image
                  src={Daniela2}
                  loading="lazy"
                  className="img-fluid w-100 h-100"
                  alt="Daniela Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <Link href="/gallery/daniela-dimitrescu/portraits/long-hairs/black-dress-red">
                    <Image
                      src={Daniela2}
                      loading="lazy"
                      className="img-fluid w-100 h-100"
                      alt="Daniela Dimitrescu"
                    />
                  </Link>
                </div>
              </div>
              <div ref={daniela3} className="featured-item mt-3">
                <Image
                  src={Daniela3}
                  loading="lazy"
                  className="img-fluid w-100 h-100"
                  alt="Daniela Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <Link href="/gallery/daniela-dimitrescu/portraits/long-hairs/white-dress-red">
                    <Image
                      src={Daniela3}
                      loading="lazy"
                      className="img-fluid w-100 h-100"
                      alt="Daniela Dimitrescu"
                    />
                  </Link>
                </div>
              </div>
              <div ref={daniela4} className="featured-item mt-3">
                <Image
                  src={Daniela4}
                  loading="lazy"
                  className="img-fluid w-100 h-100"
                  alt="Daniela Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <Link href="/gallery/daniela-dimitrescu/edited/white-dress">
                    <Image
                      src={Daniela4}
                      loading="lazy"
                      className="img-fluid w-100 h-100"
                      alt="Daniela Dimitrescu"
                    />
                  </Link>
                </div>
              </div>
              <div ref={daniela5} className="featured-item mt-3">
                <Image
                  src={Daniela5}
                  loading="lazy"
                  className="img-fluid w-100 h-100"
                  alt="Daniela Dimitrescu"
                />
                <div className="featured-links d-flex align-items-center justify-content-center">
                  <Link href="/gallery/daniela-dimitrescu/portraits/hoody/mix">
                    <Image
                      src={Daniela5}
                      loading="lazy"
                      className="img-fluid w-100 h-100"
                      alt="Daniela Dimitrescu"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="text-center textcontainer">
        <Link href="/gallery" className="exploretext mx-auto">
          Explore our photo gallery
        </Link>
      </div>
    </>
  );
};

export default FeaturedSection;
