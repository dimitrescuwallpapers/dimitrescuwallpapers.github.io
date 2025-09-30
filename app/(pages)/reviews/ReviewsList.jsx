"use client";

import { useState, useEffect } from "react";

const ProfileImage = ({ src, alt, fallbackSrc, className = "review-img" }) => {
  const [imageSrc, setImageSrc] = useState(src);
  const [retryCount, setRetryCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const maxRetries = 2;

  const handleError = () => {
    if (retryCount < maxRetries) {
      // Retry loading the original image
      setRetryCount((prev) => prev + 1);
      setIsLoading(true);
      // Force reload by adding a cache-busting parameter
      setImageSrc(`${src}?retry=${retryCount + 1}&t=${Date.now()}`);
    } else {
      // Use fallback after max retries
      setImageSrc(fallbackSrc);
      setIsLoading(false);
    }
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  // Reset when src prop changes
  useEffect(() => {
    setImageSrc(src);
    setRetryCount(0);
    setIsLoading(true);
  }, [src]);

  return (
    <img
      src={imageSrc}
      className={className}
      alt={alt}
      onError={handleError}
      onLoad={handleLoad}
      style={{
        opacity: isLoading ? 0.7 : 1,
        transition: "opacity 0.3s ease",
      }}
    />
  );
};

const ReviewsList = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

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
    <div className="container-fluid">
      <div className="row">
        <div className="col-12 text-center mb-5"></div>
      </div>
      <div className="row g-4">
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
          reviews.map((review) => (
            <div key={review.id} className="col-lg-4 col-md-6">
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
