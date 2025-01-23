"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import DanielaMain from "@/img/gallery/Daniela-Dimitrescu/Daniela-Main.jpg";
import DanielaMainSM from "@/img/gallery/Daniela-Dimitrescu/Daniela-Main-SM.jpg";
import BelaMain from "@/img/gallery/Bela-Dimitrescu/Bela-Main.jpg";
import BelaMainSM from "@/img/gallery/Bela-Dimitrescu/Bela-Main-SM.jpg";
import CassandraMain from "@/img/gallery/Cassandra-Dimitrescu/Cassandra-Main.jpg";
import CassandraMainSM from "@/img/gallery/Cassandra-Dimitrescu/Cassandra-Main-SM.jpg";

const Carousel = () => {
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
          <Image
            src={isMobile ? DanielaMainSM : DanielaMain}
            className="d-block w-100 h-100"
            alt="Daniela Dimitrescu"
            width={isMobile ? 1200 : 2650}
            height={isMobile ? 800 : 1440}
          />
        </div>

        {/* Bela Dimitrescu */}
        <div className="carousel-item" data-bs-interval={3000}>
          <Image
            src={isMobile ? BelaMainSM : BelaMain}
            className="d-block w-100 h-100"
            alt="Bela Dimitrescu"
            width={isMobile ? 1200 : 4000}
            height={isMobile ? 800 : 2113}
          />
        </div>

        {/* Cassandra Dimitrescu */}
        <div className="carousel-item" data-bs-interval={3000}>
          <Image
            src={isMobile ? CassandraMainSM : CassandraMain}
            className="d-block w-100 h-100"
            alt="Cassandra Dimitrescu"
            width={isMobile ? 1200 : 3840}
            height={isMobile ? 800 : 2160}
          />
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
