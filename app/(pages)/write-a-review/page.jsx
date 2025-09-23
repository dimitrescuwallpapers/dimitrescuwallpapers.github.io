"use client";

import React, { useState } from "react";
import Preloader from "@/components/preloader";
import { JsonLd } from "react-schemaorg";
import DanielaMain from "@/img/gallery/Daniela-Dimitrescu/Daniela-Main.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${DanielaMain.src}`;

// export const generateMetadata = () => {
//   return {
//     title: "Write a Review - Dimitrescu Wallpapers",
//     description:
//       "Share your experience with our Dimitrescu wallpapers collection. Write a review and help other users discover the best Resident Evil Village wallpapers featuring Bela, Cassandra, and Daniela Dimitrescu.",
//     keywords:
//       "Write Review, Dimitrescu Wallpapers Review, Resident Evil Village Wallpapers, Bela Dimitrescu, Cassandra Dimitrescu, Daniela Dimitrescu, Wallpaper Review",
//     openGraph: {
//       title: "Write a Review - Dimitrescu Wallpapers",
//       description:
//         "Share your experience with our Dimitrescu wallpapers collection. Write a review and help other users discover the best Resident Evil Village wallpapers featuring Bela, Cassandra, and Daniela Dimitrescu.",
//       images: [
//         {
//           url: twittercardimg,
//           alt: "Dimitrescu Wallpapers",
//         },
//       ],
//       url: "https://dimitrescuwallpapers.vercel.app/write-a-review",
//       siteName: "Dimitrescu Wallpapers",
//       type: "website",
//     },
//     twitter: {
//       card: "summary_large_image",
//       site: "@DimitrescuWallpapers",
//       title: "Write a Review - Dimitrescu Wallpapers",
//       description:
//         "Share your experience with our Dimitrescu wallpapers collection. Write a review and help other users discover the best Resident Evil Village wallpapers featuring Bela, Cassandra, and Daniela Dimitrescu.",
//       images: [twittercardimg],
//     },
//     robots: {
//       index: true,
//       follow: true,
//       nocache: false,
//       googleBot: {
//         index: true,
//         follow: true,
//         noimageindex: false,
//         "max-video-preview": -1,
//         "max-image-preview": "large",
//         "max-snippet": -1,
//       },
//     },
//   };
// };

const WriteReview = () => {
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    review: "",
    rating: 0,
  });
  const [hoveredStar, setHoveredStar] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Write a Review - Dimitrescu Wallpapers",
    url: "https://dimitrescuwallpapers.vercel.app/write-a-review",
    description:
      "Share your experience with our Dimitrescu wallpapers collection. Write a review and help other users discover the best Resident Evil Village wallpapers featuring Bela, Cassandra, and Daniela Dimitrescu.",
    image: twittercardimg,
    author: {
      "@type": "Person",
      name: "DEXBTHO",
    },
  };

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

    setIsSubmitting(true);

    try {
      // Here you would typically send the data to your backend
      // For now, we'll just simulate a successful submission
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setSubmitMessage(
        "Thank you for your review! It has been submitted successfully."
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
    <>
      <JsonLd item={websiteSchema} />
      <section id="write-review" className="reviews section">
        <div className="reviews d-flex align-items-center">
          <div className="container position-relative">
            <div className="row d-flex justify-content-center">
              <div className="col-lg-6 text-center">
                <h1 className="fw-bold main-headings reviews-headings">
                  Write a Review
                </h1>
                <p className="lead main-headings reviews-text">
                  Share your experience with us
                </p>
              </div>
            </div>
          </div>
        </div>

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
                    <div className="text-center">
                      <small className="text-muted">
                        {formData.rating > 0 && (
                          <span>
                            {formData.rating === 1 && "Poor"}
                            {formData.rating === 2 && "Fair"}
                            {formData.rating === 3 && "Good"}
                            {formData.rating === 4 && "Very Good"}
                            {formData.rating === 5 && "Excellent"}
                          </span>
                        )}
                      </small>
                    </div>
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
                    />
                  </div>

                  {submitMessage && (
                    <div
                      className={`alert ${
                        submitMessage.includes("error")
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
      </section>
      <Preloader />
    </>
  );
};

export default WriteReview;
