"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  getAuthToken,
  setAuthToken,
  getCurrentUser,
  checkUserReview,
  submitReview,
} from "@/lib/api";

const WriteReviewForm = () => {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState(null);
  const [signInError, setSignInError] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    review: "",
    rating: 0,
  });
  const [hoveredStar, setHoveredStar] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [hasExistingReview, setHasExistingReview] = useState(false);
  const [isCheckingReview, setIsCheckingReview] = useState(true);
  const [retryAfter, setRetryAfter] = useState(null);

  // Handle token extraction and auth check on mount
  useEffect(() => {
    const initAuth = async () => {
      // 1. Check for token in URL query parameter (from OAuth callback)
      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.hash.slice(1));
        const urlToken = params.get("token");
        const signInFailed = params.has("error");
        if (urlToken || signInFailed) {
          window.history.replaceState({}, document.title, window.location.pathname);
          if (urlToken) setAuthToken(urlToken);
          if (signInFailed) setSignInError(true);
        }
      }

      // 2. Fetch authenticated user profile
      const token = getAuthToken();
      if (!token) {
        setIsCheckingReview(false);
        return;
      }

      try {
        const user = await getCurrentUser();
        if (user) {
          setCurrentUser(user);
          setFormData((prev) => ({
            ...prev,
            name: user.name || "",
          }));

          // 3. Check if user already submitted a review
          const status = await checkUserReview();
          setHasExistingReview(status.hasReview);
        }
      } catch (err) {
        console.error("Error checking user auth/review status:", err);
      } finally {
        setIsCheckingReview(false);
      }
    };

    initAuth();
  }, []);

  // Countdown timer for rate limiting
  useEffect(() => {
    if (retryAfter && retryAfter > 0) {
      const timer = setInterval(() => {
        setRetryAfter((prev) => {
          if (!prev || prev <= 1) {
            setSubmitMessage("");
            return null;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [retryAfter]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "review" && value.length > 1000) return;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleStarClick = (rating) => {
    setFormData((prev) => ({
      ...prev,
      rating,
    }));
  };

  const handleStarHover = (rating) => {
    setHoveredStar(rating);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.role ||
      !formData.review ||
      formData.rating === 0
    ) {
      setSubmitMessage("Please fill in all fields and select a rating.");
      return;
    }

    if (formData.review.length < 20) {
      setSubmitMessage("Your review must be at least 20 characters long.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await submitReview(formData);

      if (!res.ok) {
        if (res.status === 401) {
          router.push("/login");
          return;
        }

        if (res.status === 409) {
          setSubmitMessage(
            "You have already submitted a review. Each user can only submit one review."
          );
          setRetryAfter(null);
          return;
        }

        if (res.status === 429) {
          const waitTime = res.retryAfter || 60;
          setRetryAfter(waitTime);
          setSubmitMessage("Too many requests. Please wait before trying again.");
          return;
        }

        if (res.securityAlert) {
          setSubmitMessage(res.error || "Security alert: input rejected.");
          setRetryAfter(null);
          return;
        }

        throw new Error(res.error || "Failed to submit review");
      }

      setSubmitMessage(
        "Thank you for your review! It has been submitted successfully and is now live on our website."
      );
      setFormData({
        name: "",
        role: "",
        review: "",
        rating: 0,
      });

      setTimeout(() => {
        router.push("/reviews");
      }, 1200);
    } catch {
      setSubmitMessage(
        "There was an error submitting your review. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isCheckingReview) {
    return (
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-md-10">
            <div className="review-form-container text-center">
              <div className="review-status-checking">
                <div className="status-spinner">
                  <div className="spinner-ring"></div>
                  <div className="spinner-ring"></div>
                  <div className="spinner-ring"></div>
                </div>
                <h4 className="status-title">Checking Review Status</h4>
                <p className="status-message">
                  Please wait while we check your review history...
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Not logged in state
  if (!currentUser) {
    return (
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-md-10">
            <div className="review-form-container text-center py-5">
              <div className="submitted-icon mb-3">
                <i className="bi bi-person-lock" style={{ fontSize: "3rem", color: "#e0a96d" }}></i>
              </div>
              <h3 className="submitted-title mb-3">Sign In Required</h3>
              <p className="submitted-message mb-4">
                You must sign in with Google, GitHub, or Discord before you can write a review.
              </p>
              {signInError && (
                <p className="alert alert-warning" role="alert">
                  Sign-in did not complete. Please try again.
                </p>
              )}
              <Link href="/login" className="btn btn-primary btn-lg px-4">
                <i className="bi bi-box-arrow-in-right me-2"></i>
                Go to Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (hasExistingReview) {
    return (
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-md-10">
            <div className="review-form-container text-center">
              <div className="review-already-submitted">
                <div className="submitted-icon">
                  <i className="bi bi-check-circle-fill"></i>
                </div>
                <h4 className="submitted-title">Review Already Submitted</h4>
                <p className="submitted-message">
                  You have already submitted a review. Each user can only submit
                  one review. Thank you for your feedback!
                </p>
                <div className="submitted-divider"></div>
                <Link href="/reviews" className="btn btn-primary">
                  <i className="bi bi-star-fill me-2"></i>
                  View All Reviews
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-lg-8 col-md-10">
          <div className="review-form-container">
            <form onSubmit={handleSubmit} className="review-form">
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="name" className="form-label">
                    Name *
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label htmlFor="role" className="form-label">
                    Role / Title *
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    placeholder="e.g., Resident Evil Fan, Gamer"
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label d-block">Rating *</label>
                <div className="star-rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      className={`star-btn ${
                        star <= (hoveredStar || formData.rating) ? "active" : ""
                      }`}
                      onClick={() => handleStarClick(star)}
                      onMouseEnter={() => handleStarHover(star)}
                      onMouseLeave={() => setHoveredStar(0)}
                    >
                      <i className="bi bi-star-fill"></i>
                    </button>
                  ))}
                  <span className="rating-text ms-2">
                    {formData.rating > 0
                      ? `${formData.rating} out of 5 stars`
                      : "Select a rating"}
                  </span>
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="review" className="form-label">
                  Review * (Minimum 20 characters)
                </label>
                <textarea
                  className="form-control"
                  id="review"
                  name="review"
                  rows="4"
                  value={formData.review}
                  onChange={handleInputChange}
                  placeholder="Share your thoughts about our Dimitrescu wallpapers..."
                  required
                ></textarea>
                <div className="form-text d-flex justify-content-between">
                  <span>Minimum 20 characters</span>
                  <span
                    className={
                      formData.review.length > 1000 ? "text-danger" : ""
                    }
                  >
                    {formData.review.length}/1000 characters
                  </span>
                </div>
              </div>

              {submitMessage && (
                <div
                  className={`alert ${
                    submitMessage.includes("error") ||
                    submitMessage.includes("already submitted") ||
                    submitMessage.includes("Please fill") ||
                    submitMessage.includes("must be at least") ||
                    submitMessage.includes("SECURITY ALERT") ||
                    submitMessage.includes("Too many requests")
                      ? "alert-danger"
                      : "alert-success"
                  } mb-3`}
                >
                  {submitMessage}
                  {retryAfter && retryAfter > 0 && (
                    <div className="mt-2">
                      <div className="countdown-display">
                        <i className="bi bi-clock me-1"></i>
                        <strong>
                          Time remaining: {Math.floor(retryAfter / 60)}{" "}
                          minute(s) {retryAfter % 60} second(s)
                        </strong>
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="text-center">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg px-5"
                  disabled={isSubmitting || (retryAfter && retryAfter > 0)}
                >
                  {isSubmitting ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                        aria-hidden="true"
                      ></span>
                      Submitting...
                    </>
                  ) : retryAfter && retryAfter > 0 ? (
                    <>
                      <i className="bi bi-clock me-2"></i>
                      Rate Limited
                    </>
                  ) : (
                    "Submit Review"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WriteReviewForm;
