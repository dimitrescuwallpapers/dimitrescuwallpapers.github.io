"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";

const WriteReviewForm = () => {
  const { data: session } = useSession();
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    review: "",
    rating: 0,
  });
  const [hoveredStar, setHoveredStar] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  useEffect(() => {
    if (session?.user) {
      setFormData((prev) => ({
        ...prev,
        name: session.user.name || "",
      }));
    }
  }, [session]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleStarClick = (rating) => {
    setFormData((prev) => ({
      ...prev,
      rating: rating,
    }));
  };

  const handleStarHover = (rating) => {
    setHoveredStar(rating);
  };

  const handleStarLeave = () => {
    setHoveredStar(0);
  };

  const renderStars = (isInteractive = false) => {
    return (
      <div className="stars d-flex justify-content-center mb-3">
        {[...Array(5)].map((_, index) => {
          const starValue = index + 1;
          const isFilled = isInteractive
            ? hoveredStar >= starValue ||
              (!hoveredStar && formData.rating >= starValue)
            : formData.rating >= starValue;

          return (
            <i
              key={index}
              className={`bi bi-star${isFilled ? "-fill" : ""} ${
                isInteractive ? "star-interactive" : ""
              }`}
              onClick={
                isInteractive ? () => handleStarClick(starValue) : undefined
              }
              onMouseEnter={
                isInteractive ? () => handleStarHover(starValue) : undefined
              }
              onMouseLeave={isInteractive ? handleStarLeave : undefined}
              style={
                isInteractive
                  ? {
                      cursor: "pointer",
                      fontSize: "1.5rem",
                      margin: "0 2px",
                      transition: "color 0.2s ease",
                    }
                  : {}
              }
            ></i>
          );
        })}
      </div>
    );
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
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 409) {
          setSubmitMessage(
            "You have already submitted a review. Each user can only submit one review."
          );
          return;
        }
        throw new Error(data.error || "Failed to submit review");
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
    } catch (error) {
      setSubmitMessage(
        "There was an error submitting your review. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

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
                    Role/Title *
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    placeholder="e.g., Gaming Enthusiast, RE Fan, etc."
                    required
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label">Rating *</label>
                {renderStars(true)}
              </div>

              <div className="mb-4">
                <label htmlFor="review" className="form-label">
                  Your Review *
                </label>
                <textarea
                  className="form-control review-textarea"
                  id="review"
                  name="review"
                  rows="6"
                  value={formData.review}
                  onChange={handleInputChange}
                  placeholder="Tell us about your experience with our wallpapers. What did you like? How was the quality? Would you recommend them to others?"
                  required
                  minLength="20"
                />
              </div>

              {submitMessage && (
                <div
                  className={`alert ${
                    submitMessage.includes("error") ||
                    submitMessage.includes("already submitted") ||
                    submitMessage.includes("Please fill") ||
                    submitMessage.includes("must be at least")
                      ? "alert-danger"
                      : "alert-success"
                  } mb-3`}
                >
                  {submitMessage}
                </div>
              )}

              <div className="text-center">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg px-5"
                  disabled={isSubmitting}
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
