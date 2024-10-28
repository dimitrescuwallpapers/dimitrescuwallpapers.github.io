"use client";

import React, { useEffect, useRef } from "react";
import Masonry from "masonry-layout";
import imagesLoaded from "imagesloaded";
import GLightbox from "@/glightbox/js/glightbox.min.js";
import "@/glightbox/css/glightbox.min.css";

const Lightboxandmasonary = ({ images }) => {
  const galleryRef = useRef(null);

  useEffect(() => {
    const adjustGalleryLayout = () => {
      if (galleryRef.current) {
        const masonryInstance = new Masonry(galleryRef.current, {
          itemSelector: ".gallery-item",
          gutter: 15,
        });

        imagesLoaded(galleryRef.current, () => {
          masonryInstance.layout();
        });
      }
    };

    const glightbox = GLightbox({
      selector: ".glightbox",
      onOpen: () => {
        const downloadButton = document.querySelector(".gdownload");
        if (downloadButton) {
          downloadButton.addEventListener("click", async (e) => {
            e.preventDefault();
            const activeSlide = glightbox.getActiveSlide();
            if (activeSlide) {
              const imageSrc = activeSlide
                .querySelector(".gslide-media img")
                .getAttribute("src");

              try {
                const response = await fetch(imageSrc);
                if (!response.ok)
                  throw new Error("Network response was not ok");

                const blob = await response.blob();
                const link = document.createElement("a");
                const url = URL.createObjectURL(blob);
                link.href = url;
                link.download = "image.jpg";
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(url); // Clean up
              } catch (error) {
                console.error("Error downloading image:", error);
              }
            }
          });
        }
      },
    });

    adjustGalleryLayout();

    return () => {
      glightbox.destroy();
    };
  }, [images]);

  return (
    <section id="gallery" className="gallery" ref={galleryRef}>
      {Object.keys(images).map((key, index) => (
        <div key={index} className="gallery-item">
          <img
            src={images[key]}
            className="img-fluid"
            alt={`Gallery Item ${index + 1}`}
          />
          <div className="gallery-links d-flex align-items-center justify-content-center">
            <a
              href={images[key]}
              className="glightbox"
              data-glightbox="zoomable: false"
            >
              <img
                src={images[key]}
                className="img-fluid"
                alt={`Gallery Item ${index + 1}`}
              />
            </a>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Lightboxandmasonary;