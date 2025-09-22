"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import ReviewsText from "@/components/main_page_components/reviewsText";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

import "swiper/css";
import "swiper/css/pagination";

const Reviews = () => {
  const reviewsTextRef = useRef(null);

  useGSAP(() => {
    gsap.to(reviewsTextRef.current, {
      x: "231%",
      scrollTrigger: {
        trigger: ".reviewsText",
        start: "top 100%",
        end: "top -150%",
        scrub: 2,
      },
    });
  });

  const reviews = [
    {
      id: 1,
      name: "Alexandra Dimitrescu",
      role: "Gaming Enthusiast",
      text: "These wallpapers are absolutely stunning! The quality and attention to detail in each image captures the essence of the Dimitrescu family perfectly. I've been using them for months and they never get old.",
      image: "",
    },
    {
      id: 2,
      name: "Marcus Resident",
      role: "RE Village Fan",
      text: "As a huge Resident Evil fan, I was blown away by this collection. The wallpapers are high-quality and perfectly showcase the elegance and mystery of the Dimitrescu daughters. Highly recommended!",
      image: "",
    },
    {
      id: 3,
      name: "Elena Castle",
      role: "Digital Artist",
      text: "The artistic quality of these wallpapers is exceptional. Each one tells a story and brings the world of Resident Evil Village to life on my desktop. The variety and quality are unmatched.",
      image: "",
    },
    {
      id: 4,
      name: "Victor Village",
      role: "Gaming Content Creator",
      text: "I've been using these wallpapers for my gaming setup and they look incredible. The resolution is perfect for multiple monitors and the dark aesthetic fits perfectly with my gaming room.",
      image: "",
    },
    {
      id: 5,
      name: "Isabella Gothic",
      role: "Wallpaper Collector",
      text: "This is hands down the best collection of Dimitrescu wallpapers I've found. The curation is excellent and each wallpaper is a masterpiece. My devices have never looked better!",
      image: "",
    },
  ];

  const renderStars = () => {
    return (
      <div className="stars">
        {[...Array(5)].map((_, index) => (
          <i key={index} className="bi bi-star-fill"></i>
        ))}
      </div>
    );
  };

  return (
    <section id="reviews" className="reviews section">
      <div className="container-fluid">
        <div className="reviewsText">
          <h1 ref={reviewsTextRef}>Reviews</h1>
        </div>
        <Swiper
          modules={[Autoplay, Pagination]}
          loop={true}
          speed={600}
          autoplay={{
            delay: 5000,
          }}
          slidesPerView="auto"
          centeredSlides={true}
          pagination={{
            clickable: true,
          }}
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 40,
              centeredSlides: true,
            },
            1200: {
              slidesPerView: 3,
              spaceBetween: 1,
              centeredSlides: false,
            },
          }}
          className="reviews-swiper"
        >
          {reviews.map((review) => (
            <SwiperSlide key={review.id}>
              <div className="review-item">
                {renderStars()}
                <p>{review.text}</p>
                <div className="profile mt-auto">
                  <img
                    src={review.image}
                    className="review-img"
                    alt={review.name}
                    onError={(e) => {
                      e.target.src =
                        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMzIiIGZpbGw9IiM2MzY2RjEiLz4KPHN2ZyB4PSIyMCIgeT0iMjAiIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIj4KPHBhdGggZD0iTTEyIDEyQzE0LjIwOTEgMTIgMTYgMTAuMjA5MSAxNiA4QzE2IDUuNzkwODYgMTQuMjA5MSA0IDEyIDRDOS43OTA4NiA0IDggNS43OTA4NiA4IDhDOCAxMC4yMDkxIDkuNzkwODYgMTIgMTIgMTJaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBkPSJNMTIgMTRDOC42ODYyOSAxNCA2IDE2LjY4NjMgNiAyMEgxOEMxOCAxNi42ODYzIDE1LjMxMzcgMTQgMTIgMTRaIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4KPC9zdmc+";
                    }}
                  />
                  <h3>{review.name}</h3>
                  <h4>{review.role}</h4>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <ReviewsText />
      </div>
    </section>
  );
};

export default Reviews;
