import Preloader from "@/components/preloader";
import { JsonLd } from "react-schemaorg";
import DanielaMain from "@/img/gallery/Daniela-Dimitrescu/Daniela-Main.jpg";
import ReviewsText from "./reviewsText";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${DanielaMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Dimitrescu Wallpapers - Reviews",
    description:
      "Discover Thousands of Stunning Dimitrescu Wallpapers from Resident Evil Village. Featuring Bela Dimitrescu Wallpapers, Cassandra Dimitrescu Wallpapers, and Daniela Dimitrescu Wallpapers, our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    keywords:
      "Bela Dimitrescu Wallpapers, Cassandra Dimitrescu Wallpapers, Daniela Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
    openGraph: {
      title: "Dimitrescu Wallpapers - Reviews",
      description:
        "Discover Thousands of Stunning Dimitrescu Wallpapers from Resident Evil Village. Featuring Bela Dimitrescu Wallpapers, Cassandra Dimitrescu Wallpapers, and Daniela Dimitrescu Wallpapers, our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/reviews",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Dimitrescu Wallpapers - Reviews",
      description:
        "Discover Thousands of Stunning Dimitrescu Wallpapers from Resident Evil Village. Featuring Bela Dimitrescu Wallpapers, Cassandra Dimitrescu Wallpapers, and Daniela Dimitrescu Wallpapers, our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
      images: [twittercardimg],
    },
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        noimageindex: false,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
};

const Reviews = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Dimitrescu Wallpapers - Reviews",
    url: "https://dimitrescuwallpapers.vercel.app/reviews",
    description:
      "Discover Thousands of Stunning Dimitrescu Wallpapers from Resident Evil Village. Featuring Bela Dimitrescu Wallpapers, Cassandra Dimitrescu Wallpapers, and Daniela Dimitrescu Wallpapers, our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    image: twittercardimg,
    author: {
      "@type": "Person",
      name: "DEXBTHO",
    },
    keywords:
      "Bela Dimitrescu Wallpapers, Cassandra Dimitrescu Wallpapers, Daniela Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
  };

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
    <>
      <JsonLd item={websiteSchema} />
      <section id="reviews" className="reviews section">
        <div className="reviews d-flex align-items-center">
          <div className="container position-relative">
            <div className="row d-flex justify-content-center">
              <div className="col-lg-6 text-center">
                <h1 className="fw-bold main-headings reviews-headings">
                  Reviews
                </h1>
                <p className="lead main-headings reviews-text">
                  What our users say about our wallpapers
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="container-fluid">
          <div className="row">
            <div className="col-12 text-center mb-5"></div>
          </div>
          <div className="row g-4">
            {reviews.map((review) => (
              <div key={review.id} className="col-lg-4 col-md-6">
                <div className="review-item">
                  {renderStars()}
                  <p>{review.text}</p>
                  <div className="profile">
                    <img
                      src={review.image}
                      className="review-img"
                      alt={review.name}
                    />
                    <h3>{review.name}</h3>
                    <h4>{review.role}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <ReviewsText />
        </div>
      </section>
      <Preloader />
    </>
  );
};

export default Reviews;
