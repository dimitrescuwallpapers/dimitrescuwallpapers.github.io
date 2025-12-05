import PreloaderWrapper from "@/components/preloader/PreloaderWrapper";
import { JsonLd } from "react-schemaorg";
import DanielaMain from "@/img/gallery/Daniela-Dimitrescu/Daniela-Main.jpg";
import WriteReviewForm from "./WriteReviewForm";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${DanielaMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Dimitrescu Wallpapers - Write a Review",
    description:
      "Share your experience with our Dimitrescu wallpapers collection. Write a review and help other users discover the best Resident Evil Village wallpapers featuring Bela, Cassandra, and Daniela Dimitrescu.",
    keywords:
      "Write Review, Dimitrescu Wallpapers Review, Resident Evil Village Wallpapers, Bela Dimitrescu, Cassandra Dimitrescu, Daniela Dimitrescu, Wallpaper Review",
    openGraph: {
      title: "Dimitrescu Wallpapers - Write a Review",
      description:
        "Share your experience with our Dimitrescu wallpapers collection. Write a review and help other users discover the best Resident Evil Village wallpapers featuring Bela, Cassandra, and Daniela Dimitrescu.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/write-a-review",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Dimitrescu Wallpapers - Write a Review",
      description:
        "Share your experience with our Dimitrescu wallpapers collection. Write a review and help other users discover the best Resident Evil Village wallpapers featuring Bela, Cassandra, and Daniela Dimitrescu.",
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

const WriteReview = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Dimitrescu Wallpapers - Write a Review",
    url: "https://dimitrescuwallpapers.vercel.app/write-a-review",
    description:
      "Share your experience with our Dimitrescu wallpapers collection. Write a review and help other users discover the best Resident Evil Village wallpapers featuring Bela, Cassandra, and Daniela Dimitrescu.",
    image: twittercardimg,
    author: {
      "@type": "Person",
      name: "DEXBTHO",
    },
  };

  return (
    <PreloaderWrapper isRouteChange={true} text="Write a Review">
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

        <WriteReviewForm />
      </section>
    </PreloaderWrapper>
  );
};

export default WriteReview;
