"use client";

import React from "react";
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
  const featuredtextRef = useRef(null);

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
  });

  return (
    <>
      <section id="featured" className="featured">
        <div className="container-fluid">
          <div className="featuredText">
            <h1 ref={featuredtextRef}>Featured Photos</h1>
          </div>
          <div className="row gy-4 justify-content-center">
            <div className="col-xl-3 col-lg-4 col-md-6 col-6">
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
              <div className="featured-item mt-3">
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
              <div className="featured-item mt-3">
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
              <div className="featured-item mt-3">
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
              <div className="featured-item mt-3">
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
            <div className="col-xl-3 col-lg-4 col-md-6 col-6">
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
              <div className="featured-item mt-3">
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
              <div className="featured-item mt-3">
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
              <div className="featured-item mt-3">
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
              <div className="featured-item mt-3">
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
            <div className="col-xl-3 col-lg-4 col-md-6 col-6">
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
              <div className="featured-item mt-3">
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
              <div className="featured-item mt-3">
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
              <div className="featured-item mt-3">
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
              <div className="featured-item mt-3">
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
      <div className="see-more mt-4 text-center">
        <Link href="/gallery" className="btn-see-more mx-auto">
          Explore our photo gallery
        </Link>
      </div>
    </>
  );
};

export default FeaturedSection;
