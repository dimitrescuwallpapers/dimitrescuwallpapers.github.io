import { JsonLd } from "react-schemaorg";
import Footer from "@/components/footer";
import Header from "@/components/header";
import VideoPreloader from "@/components/video_preloader";
import ScrollToTopButton from "@/components/scroll_to_top";
import Video from "./video";
import CassandraMain from "@/img/gallery/Cassandra-Dimitrescu/Long-Hairs/Portraits/Cassandra-Original-Brunette.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${CassandraMain.src}`;

export const generateMetadata = () => {
  return {
    title:
      "Cassandra Dimitrescu - Original Dress Brunette Long Hairs - Model Viewer",
    description:
      "Immerse yourself in the extraordinary world of Cassandra Dimitrescu Long Hairs Black Dress SCPs from Resident Evil Village, now featuring in our Model Viewer. Explore stunning animations that will leave you in awe.",
    keywords:
      "Cassandra Dimitrescu Model Viewer, Cassandra Dimitrescu SCPs, Cassandra Dimitrescu Black Dress Model Viewer, Cassandra Dimitrescu Black Dress Animations, Cassandra Dimitrescu Black Dress SCPs, SCPs Animations Cassandra Dimitrescu, Dimitrescu Daughters SCPs Animations, Cassandra Dimitrescu Fan Art SCPs, Cassandra Dimitrescu Animation Viewer, Cassandra Dimitrescu SCPs Models, Resident Evil Village SCPs Animations, Lady Dimitrescu's Daughters SCPs Models, Resident Evil 8 SCPs Animation Viewer, Dimitrescu Family SCPs Animations, Resident Evil Village SCPs Art, High Quality Dimitrescu Daughters SCPs Animations, RE8 SCPs Daughters Animations",
    openGraph: {
      title:
        "Cassandra Dimitrescu - Original Dress Brunette Long Hairs - Model Viewer",
      description:
        "Immerse yourself in the extraordinary world of Cassandra Dimitrescu Long Hairs Black Dress SCPs from Resident Evil Village, now featuring in our Model Viewer. Explore stunning animations that will leave you in awe.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/model-viewer/cassandra-dimitrescu/long-hairs/original-brunette",
      siteName:
        "Cassandra Dimitrescu - Original Dress Brunette Long Hairs - Model Viewer",
      type: "website",
    },
    twitter: {
      card: twittercardimg,
      site: "@DimitrescuWallpapers",
      title:
        "Cassandra Dimitrescu - Original Dress Brunette Long Hairs - Model Viewer",
      description:
        "Immerse yourself in the extraordinary world of Cassandra Dimitrescu Long Hairs Black Dress SCPs from Resident Evil Village, now featuring in our Model Viewer. Explore stunning animations that will leave you in awe.",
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

const CassandraDimitrescuBlackModelViewer = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Cassandra Dimitrescu - Original Dress Brunette Long Hairs - Model Viewer",
    url: "https://dimitrescuwallpapers.vercel.app/model-viewer/cassandra-dimitrescu/long-hairs/original-brunette",
    description:
      "Immerse yourself in the extraordinary world of Cassandra Dimitrescu Long Hairs Black Dress SCPs from Resident Evil Village, now featuring in our Model Viewer. Explore stunning animations that will leave you in awe.",
    image: twittercardimg,
    author: {
      "@type": "Person",
      name: "DEXBTHO",
    },
    keywords:
      "Cassandra Dimitrescu Model Viewer, Cassandra Dimitrescu SCPs, Cassandra Dimitrescu Black Dress Model Viewer, Cassandra Dimitrescu Black Dress Animations, Cassandra Dimitrescu Black Dress SCPs, SCPs Animations Cassandra Dimitrescu, Dimitrescu Daughters SCPs Animations, Cassandra Dimitrescu Fan Art SCPs, Cassandra Dimitrescu Animation Viewer, Cassandra Dimitrescu SCPs Models, Resident Evil Village SCPs Animations, Lady Dimitrescu's Daughters SCPs Models, Resident Evil 8 SCPs Animation Viewer, Dimitrescu Family SCPs Animations, Resident Evil Village SCPs Art, High Quality Dimitrescu Daughters SCPs Animations, RE8 SCPs Daughters Animations",
  };

  return (
    <>
      <JsonLd item={websiteSchema} />
      <Header />
      <main id="main" data-aos="fade-up" data-aos-delay={150}>
        {/* ======= End Page Header ======= */}
        <div className="page-header d-flex align-items-center">
          <div className="container position-relative">
            <div className="row d-flex justify-content-center">
              <div className="col-lg-6 text-center">
                <h1 className="main-headings">
                  Cassandra Dimitrescu <br /> Original Dress Brunette
                </h1>
              </div>
            </div>
          </div>
        </div>
        {/* End Page Header */}
        {/* ======= Model Section ======= */}
        <Video />
        {/* End Model Section */}
      </main>
      <Footer />
      <ScrollToTopButton />
      <VideoPreloader />
    </>
  );
};

export default CassandraDimitrescuBlackModelViewer;
