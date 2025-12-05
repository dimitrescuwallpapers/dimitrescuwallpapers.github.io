"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import ReviewsText from "@/components/main_page_components/reviewsText";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState, useEffect } from "react";
import { useScrollTriggerAfterPreloader } from "@/hooks/useScrollTriggerAfterPreloader";
gsap.registerPlugin(ScrollTrigger);

import "swiper/css";
import "swiper/css/navigation";

const ProfileImage = ({ src, alt, fallbackSrc, className = "review-img" }) => {
  const [imageSrc, setImageSrc] = useState(src);
  const [retryCount, setRetryCount] = useState(0);
  const maxRetries = 2;

  const handleError = () => {
    if (retryCount < maxRetries) {
      // Retry loading the original image
      setRetryCount((prev) => prev + 1);
      // Force reload by adding a cache-busting parameter
      setImageSrc(`${src}?retry=${retryCount + 1}&t=${Date.now()}`);
    } else {
      // Use fallback after max retries
      setImageSrc(fallbackSrc);
    }
  };

  // Reset when src prop changes
  useEffect(() => {
    setImageSrc(src);
    setRetryCount(0);
  }, [src]);

  return (
    <img src={imageSrc} className={className} alt={alt} onError={handleError} />
  );
};

const Reviews = () => {
  const reviewsTextRef = useRef(null);
  const swiperRef = useRef(null);
  const reviewsSwiperRef = useRef(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [totalSlides, setTotalSlides] = useState(0);
  const scrollTriggerInstances = useRef([]);
  const matchMediaRef = useRef(null);

  const initScrollTriggers = () => {
    const textTrigger = gsap.to(reviewsTextRef.current, {
      x: "231%",
      scrollTrigger: {
        trigger: ".reviewsText",
        start: "top 100%",
        end: "top -150%",
        scrub: 2,
        invalidateOnRefresh: true,
      },
    });
    scrollTriggerInstances.current.push(textTrigger.scrollTrigger);

    let mm = gsap.matchMedia();
    matchMediaRef.current = mm;

    mm.add("(min-width: 991px)", () => {
      const swiperTrigger = gsap.fromTo(
        reviewsSwiperRef.current,
        {
          scale: 0.5,
        },
        {
          scale: 1,
          scrollTrigger: {
            trigger: ".reviews-swiper",
            start: "top 100%",
            end: "top 60%",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        }
      );
      scrollTriggerInstances.current.push(swiperTrigger.scrollTrigger);
    });

    mm.add("(max-width: 991px)", () => {
      const swiperMobileTrigger = gsap.fromTo(
        reviewsSwiperRef.current,
        {
          scale: 0.3,
        },
        {
          scale: 1,
          scrollTrigger: {
            trigger: ".reviews-swiper",
            start: "top 100%",
            end: "top 80%",
            scrub: 5,
            invalidateOnRefresh: true,
          },
        }
      );
      scrollTriggerInstances.current.push(swiperMobileTrigger.scrollTrigger);
    });

    // Return cleanup function
    return () => {
      scrollTriggerInstances.current.forEach((trigger) => {
        if (trigger) trigger.kill();
      });
      scrollTriggerInstances.current = [];
      if (matchMediaRef.current) {
        matchMediaRef.current.kill();
        matchMediaRef.current = null;
      }
    };
  };

  useScrollTriggerAfterPreloader(initScrollTriggers);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch("/api/reviews");
        if (response.ok) {
          const data = await response.json();
          setReviews(data);
        } else {
          console.error("Failed to fetch reviews");
        }
      } catch (error) {
        console.error("Error fetching reviews:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  const renderStars = (rating = 5) => {
    return (
      <div className="stars-container">
        <div className="stars">
          {[...Array(5)].map((_, index) => (
            <i
              key={index}
              className={`bi bi-star${index < rating ? "-fill" : ""}`}
            ></i>
          ))}
        </div>
        <span className="rating-text">{rating}/5</span>
      </div>
    );
  };

  // Custom pagination logic - show max 7 dots
  const renderCustomPagination = () => {
    if (totalSlides <= 1) return null;

    const maxDots = 7;
    const dots = [];

    if (totalSlides <= maxDots) {
      // Show all dots if total slides is less than max
      for (let i = 0; i < totalSlides; i++) {
        dots.push(
          <button
            key={i}
            className={`custom-pagination-dot ${
              i === currentSlide ? "active" : ""
            }`}
            onClick={() => swiperRef.current?.swiper?.slideTo(i)}
          />
        );
      }
    } else {
      // Show limited dots with current position indicator
      const startDot = Math.max(0, currentSlide - Math.floor(maxDots / 2));
      const endDot = Math.min(totalSlides - 1, startDot + maxDots - 1);

      // Adjust start if we're near the end
      const adjustedStart = Math.max(0, endDot - maxDots + 1);

      for (let i = adjustedStart; i <= endDot; i++) {
        dots.push(
          <button
            key={i}
            className={`custom-pagination-dot ${
              i === currentSlide ? "active" : ""
            }`}
            onClick={() => swiperRef.current?.swiper?.slideTo(i)}
          />
        );
      }
    }

    return (
      <div className="custom-pagination">
        <div className="pagination-dots">{dots}</div>
        <div className="pagination-info">
          {currentSlide + 1} / {totalSlides}
        </div>
      </div>
    );
  };

  return (
    <section id="reviews" className="reviews section">
      <div className="container-fluid">
        <div className="reviewsText">
          <h1 ref={reviewsTextRef}>Reviews</h1>
        </div>
        <div ref={reviewsSwiperRef}>
          <Swiper
            ref={swiperRef}
            modules={[Autoplay, Navigation]}
            loop={true}
            speed={600}
            autoplay={{
              delay: 5000,
            }}
            slidesPerView="auto"
            centeredSlides={true}
            navigation={{
              nextEl: ".swiper-button-next-custom",
              prevEl: ".swiper-button-prev-custom",
            }}
            onSlideChange={(swiper) => {
              setCurrentSlide(swiper.realIndex);
            }}
            onSwiper={(swiper) => {
              setTotalSlides(swiper.slides.length);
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
            {loading ? (
              <SwiperSlide>
                <div className="review-item review-skeleton">
                  <div className="skeleton-stars"></div>
                  <div className="skeleton-text"></div>
                  <div className="skeleton-text short"></div>
                  <div className="skeleton-profile">
                    <div className="skeleton-avatar"></div>
                    <div className="skeleton-name"></div>
                    <div className="skeleton-role"></div>
                  </div>
                </div>
              </SwiperSlide>
            ) : reviews.length > 0 ? (
              reviews.map((review) => (
                <SwiperSlide key={review.id}>
                  <div className="review-item review-card">
                    <div className="review-header">
                      {renderStars(review.rating)}
                    </div>
                    <div className="review-content">
                      <p className="review-text">&quot;{review.review}&quot;</p>
                    </div>
                    <div className="profile">
                      <div className="avatar-container">
                        <ProfileImage
                          src={review.image}
                          alt={review.name}
                          fallbackSrc="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMzIiIGZpbGw9IiM2MzY2RjEiLz4KPHN2ZyB4PSIyMCIgeT0iMjAiIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIj4KPHBhdGggZD0iTTEyIDEyQzE0LjIwOTEgMTIgMTYgMTAuMjA5MSAxNiA4QzE2IDUuNzkwODYgMTQuMjA5MSA0IDEyIDRDOS43OTA4NiA0IDggNS43OTA4NiA4IDhDOCAxMC4yMDkxIDkuNzkwODYgMTIgMTIgMTJaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBkPSJNMTIgMTRDOC42ODYyOSAxNCA2IDE2LjY4NjMgNiAyMEgxOEMxOCAxNi42ODYzIDE1LjMxMzcgMTQgMTIgMTRaIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4KPC9zdmc+"
                        />
                        <div className="avatar-border"></div>
                      </div>
                      <div className="profile-info">
                        <h3 className="reviewer-name">{review.name}</h3>
                        <h4 className="reviewer-role">{review.role}</h4>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))
            ) : (
              <div className="review-item review-empty">
                <div className="empty-state">
                  <i className="bi bi-chat-quote"></i>
                  <p>No reviews available at the moment.</p>
                </div>
              </div>
            )}
          </Swiper>
        </div>

        {/* Custom Navigation Controls */}
        <div className="swiper-navigation-custom">
          <button className="swiper-button-prev-custom">
            <i className="bi bi-chevron-left"></i>
          </button>
          <button className="swiper-button-next-custom">
            <i className="bi bi-chevron-right"></i>
          </button>
        </div>

        {/* Custom Pagination */}
        {renderCustomPagination()}

        <ReviewsText />
      </div>
    </section>
  );
};

export default Reviews;
