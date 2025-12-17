"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useScrollTriggerAfterPreloader } from "@/hooks/useScrollTriggerAfterPreloader";

gsap.registerPlugin(ScrollTrigger);

const ProfileImage = ({ src, alt, fallbackSrc, className = "review-img" }) => {
  const [imageSrc, setImageSrc] = useState(src);
  const [retryCount, setRetryCount] = useState(0);
  const maxRetries = 2;

  const handleError = () => {
    if (retryCount < maxRetries) {
      setRetryCount((prev) => prev + 1);
      setImageSrc(`${src}?retry=${retryCount + 1}&t=${Date.now()}`);
    } else {
      setImageSrc(fallbackSrc);
    }
  };

  useEffect(() => {
    setImageSrc(src);
    setRetryCount(0);
  }, [src]);

  return (
    <img src={imageSrc} className={className} alt={alt} onError={handleError} />
  );
};

const ReviewsList = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const cardRefs = useRef([]);
  const gsapCtxRef = useRef(null);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch("/api/reviews");
        if (response.ok) {
          const data = await response.json();
          setReviews(data);
        } else {
          console.log("Failed to fetch reviews");
          setReviews([]);
        }
      } catch (error) {
        console.error("Error fetching reviews:", error);
        setReviews([]);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  const setInitialState = (cardRef, index) => {
    if (!cardRef) return;

    const isDesktop = window.innerWidth >= 992;

    if (isDesktop) {
      if (index % 3 === 0) {
        gsap.set(cardRef, { x: "-100%", y: "-2%", force3D: true });
      } else if (index % 3 === 1) {
        gsap.set(cardRef, { x: "0%", y: "50%", force3D: true });
      } else {
        gsap.set(cardRef, { x: "100%", y: "-2%", force3D: true });
      }
    } else {
      if (index % 2 === 0) {
        gsap.set(cardRef, { x: "-100%", y: "-10%", force3D: true });
      } else {
        gsap.set(cardRef, { x: "100%", y: "-10%", force3D: true });
      }
    }
  };

  const initScrollTriggers = useCallback(() => {
    const timeoutId = setTimeout(() => {
      if (gsapCtxRef.current) {
        gsapCtxRef.current.revert();
      }

      const validRefs = cardRefs.current.filter((ref) => ref !== null);
      if (!validRefs.length) return;

      gsapCtxRef.current = gsap.context(() => {
        const mm = gsap.matchMedia();

        // Desktop animations
        mm.add("(min-width: 992px)", () => {
          cardRefs.current.forEach((cardRef, index) => {
            if (!cardRef) return;

            if (index % 3 === 0) {
              gsap.fromTo(
                cardRef,
                { x: "-100%", y: "-2%" },
                {
                  x: "0%",
                  y: "0%",
                  ease: "none",
                  force3D: true,
                  scrollTrigger: {
                    trigger: cardRef,
                    start: "top 100%",
                    end: "top 30%",
                    scrub: 1,
                  },
                }
              );
            } else if (index % 3 === 1) {
              gsap.fromTo(
                cardRef,
                { x: "0%", y: "50%" },
                {
                  x: "0%",
                  y: "0%",
                  ease: "none",
                  force3D: true,
                  scrollTrigger: {
                    trigger: cardRef,
                    start: "top 100%",
                    end: "top 60%",
                    scrub: 1,
                  },
                }
              );
            } else {
              gsap.fromTo(
                cardRef,
                { x: "100%", y: "-2%" },
                {
                  x: "0%",
                  y: "0%",
                  ease: "none",
                  force3D: true,
                  scrollTrigger: {
                    trigger: cardRef,
                    start: "top 100%",
                    end: "top 30%",
                    scrub: 1,
                  },
                }
              );
            }
          });
        });

        // Mobile animations
        mm.add("(max-width: 991px)", () => {
          cardRefs.current.forEach((cardRef, index) => {
            if (!cardRef) return;

            const fromX = index % 2 === 0 ? "-100%" : "100%";
            gsap.fromTo(
              cardRef,
              { x: fromX, y: "-10%" },
              {
                x: "0%",
                y: "0%",
                ease: "none",
                force3D: true,
                scrollTrigger: {
                  trigger: cardRef,
                  start: "top 100%",
                  end: "top 20%",
                  scrub: 1,
                },
              }
            );
          });
        });
      });

      ScrollTrigger.refresh();
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      if (gsapCtxRef.current) {
        gsapCtxRef.current.revert();
        gsapCtxRef.current = null;
      }
    };
  }, []);

  useScrollTriggerAfterPreloader(initScrollTriggers);

  useEffect(() => {
    if (!loading && reviews.length > 0) {
      const timer = setTimeout(() => {
        const validRefs = cardRefs.current.filter((ref) => ref !== null);
        if (validRefs.length > 0 && !gsapCtxRef.current) {
          initScrollTriggers();
        }
      }, 400);

      return () => clearTimeout(timer);
    }
  }, [reviews, loading, initScrollTriggers]);

  // Prevent horizontal scroll on mobile
  useEffect(() => {
    if (window.innerWidth <= 991) {
      const originalOverflowX = document.body.style.overflowX;
      const originalHtmlOverflowX = document.documentElement.style.overflowX;
      document.body.style.overflowX = "hidden";
      document.documentElement.style.overflowX = "hidden";

      return () => {
        document.body.style.overflowX = originalOverflowX;
        document.documentElement.style.overflowX = originalHtmlOverflowX;
      };
    }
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

  return (
    <div
      className="container-fluid"
      style={{ overflowX: "hidden", overflowY: "hidden" }}
    >
      <div className="row">
        <div className="col-12 text-center mb-5"></div>
      </div>
      <div
        className="row g-4"
        style={{ overflowX: "hidden", overflowY: "hidden" }}
      >
        {loading ? (
          <>
            {[...Array(6)].map((_, index) => (
              <div key={index} className="col-lg-4 col-md-6">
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
              </div>
            ))}
          </>
        ) : reviews.length > 0 ? (
          reviews.map((review, index) => (
            <div key={review.id} className="col-lg-4 col-md-6">
              <div
                ref={(el) => {
                  cardRefs.current[index] = el;
                  // Set initial state immediately when ref is set
                  if (el) {
                    setInitialState(el, index);
                  }
                }}
                className="review-item review-card"
              >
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
            </div>
          ))
        ) : (
          <div className="col-12">
            <div className="review-item review-empty">
              <div className="empty-state">
                <h3>No reviews yet</h3>
                <p>
                  Be the first to share your experience with our wallpapers!
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewsList;
