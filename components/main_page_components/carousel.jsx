"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useScroll, useTransform, motion } from "framer-motion";
import DanielaMain from "@/img/gallery/Daniela-Dimitrescu/Daniela-Main.jpg";
import DanielaMainSM from "@/img/gallery/Daniela-Dimitrescu/Daniela-Main-SM.jpg";
import BelaMain from "@/img/gallery/Bela-Dimitrescu/Bela-Main.jpg";
import BelaMainSM from "@/img/gallery/Bela-Dimitrescu/Bela-Main-SM.jpg";
import CassandraMain from "@/img/gallery/Cassandra-Dimitrescu/Cassandra-Main.jpg";
import CassandraMainSM from "@/img/gallery/Cassandra-Dimitrescu/Cassandra-Main-SM.jpg";

const ParallaxImage = ({ src, alt, width, height }) => {
  const container = useRef();

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0vh", "50vh"]);

  return (
    <div ref={container} className="h-100 overflow-hidden">
      <motion.div style={{ y }} className="relative h-full">
        <Image
          src={src}
          className="d-block w-100 h-100"
          alt={alt}
          width={width}
          height={height}
          style={{ objectFit: "cover" }}
        />
      </motion.div>
    </div>
  );
};

const StaticImage = ({ src, alt, width, height }) => {
  return (
    <div className="h-100 overflow-hidden">
      <div className="relative h-full">
        <Image
          src={src}
          className="d-block w-100 h-100"
          alt={alt}
          width={width}
          height={height}
          style={{ objectFit: "cover" }}
        />
      </div>
    </div>
  );
};

const Carousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const useIsMobile = (breakpoint) => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
      const handleResize = () => {
        setIsMobile(window.innerWidth <= breakpoint);
      };

      handleResize();

      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);
      };
    }, [breakpoint]);

    return isMobile;
  };

  const isMobile = useIsMobile(700);

  useEffect(() => {
    const carousel = document.getElementById("carouselExampleInterval");
    if (carousel) {
      const handleSlide = (event) => {
        const activeItem = event.target.querySelector(".carousel-item.active");
        if (activeItem) {
          const index = Array.from(
            event.target.querySelectorAll(".carousel-item")
          ).indexOf(activeItem);
          setActiveIndex(index);
        }
      };

      carousel.addEventListener("slide.bs.carousel", handleSlide);
      carousel.addEventListener("slid.bs.carousel", handleSlide);

      return () => {
        carousel.removeEventListener("slide.bs.carousel", handleSlide);
        carousel.removeEventListener("slid.bs.carousel", handleSlide);
      };
    }
  }, []);

  return (
    <div
      id="carouselExampleInterval"
      className="carousel slide"
      data-bs-ride="carousel"
      data-aos="fade-up"
      data-aos-delay={150}
    >
      <div className="carousel-inner">
        {/* Daniela Dimitrescu */}
        <div className="carousel-item active" data-bs-interval={3000}>
          {activeIndex === 0 ? (
            <ParallaxImage
              src={isMobile ? DanielaMainSM : DanielaMain}
              alt="Daniela Dimitrescu"
              width={isMobile ? 1200 : 2650}
              height={isMobile ? 800 : 1440}
            />
          ) : (
            <StaticImage
              src={isMobile ? DanielaMainSM : DanielaMain}
              alt="Daniela Dimitrescu"
              width={isMobile ? 1200 : 2650}
              height={isMobile ? 800 : 1440}
            />
          )}
        </div>

        {/* Bela Dimitrescu */}
        <div className="carousel-item" data-bs-interval={3000}>
          {activeIndex === 1 ? (
            <ParallaxImage
              src={isMobile ? BelaMainSM : BelaMain}
              alt="Bela Dimitrescu"
              width={isMobile ? 1200 : 4000}
              height={isMobile ? 800 : 2113}
            />
          ) : (
            <StaticImage
              src={isMobile ? BelaMainSM : BelaMain}
              alt="Bela Dimitrescu"
              width={isMobile ? 1200 : 4000}
              height={isMobile ? 800 : 2113}
            />
          )}
        </div>

        {/* Cassandra Dimitrescu */}
        <div className="carousel-item" data-bs-interval={3000}>
          {activeIndex === 2 ? (
            <ParallaxImage
              src={isMobile ? CassandraMainSM : CassandraMain}
              alt="Cassandra Dimitrescu"
              width={isMobile ? 1200 : 3840}
              height={isMobile ? 800 : 2160}
            />
          ) : (
            <StaticImage
              src={isMobile ? CassandraMainSM : CassandraMain}
              alt="Cassandra Dimitrescu"
              width={isMobile ? 1200 : 3840}
              height={isMobile ? 800 : 2160}
            />
          )}
        </div>
      </div>

      {/* Carousel Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExampleInterval"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true" />
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExampleInterval"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true" />
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
};

export default Carousel;
