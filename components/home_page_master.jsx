"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Footer from "@/components/footer";
import Preloader from "@/components/preloader/homePreloader";
import ScrollToTopButton from "@/components/scroll_to_top";
import HomeNavbar from "@/components/home_navbar";
import Carousel from "@/components/main_page_components/carousel";
import FeaturedSection from "@/components/main_page_components/featured";
import CastleDimitrescuSection from "@/components/main_page_components/castle";
import AiCharacters from "@/components/main_page_components/aicharacters";
import StoriesSection from "@/components/main_page_components/stories";
import ModsSection from "@/components/main_page_components/mods";
import Previews from "@/components/main_page_components/previews";
import Reviews from "@/components/main_page_components/reviews";
gsap.registerPlugin(ScrollTrigger);

const HomePageMaster = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
      document.body.style.cursor = "default";
      window.scrollTo(0, 0);
    }, 1500);
  }, []);

  // Refresh ScrollTrigger after preloader and content animations complete
  useEffect(() => {
    if (!isLoading) {
      // Wait for preloader exit animation (0.8s) + content animation (1.1s) to complete
      const refreshTimer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 2000); // 0.8s (preloader exit) + 1.1s (content animation) + buffer

      return () => clearTimeout(refreshTimer);
    }
  }, [isLoading]);

  const contentAnim = {
    initial: { y: 200, opacity: 0 },
    animate: {
      y: 0,
      opacity: 1,
      transition: { duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.1 },
    },
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <Preloader />}
      </AnimatePresence>

      <motion.div
        variants={contentAnim}
        initial="initial"
        animate={!isLoading ? "animate" : ""}
      >
        {!isLoading && <HomeNavbar />}
        <Carousel />
        <main id="main">
          <FeaturedSection />
          <CastleDimitrescuSection />
          <AiCharacters />
          <StoriesSection />
          <ModsSection />
          <Previews />
          <Reviews />
        </main>
        <Footer />
        <ScrollToTopButton />
      </motion.div>
    </>
  );
};

export default HomePageMaster;
