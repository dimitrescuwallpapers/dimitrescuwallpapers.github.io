import { JsonLd } from "react-schemaorg";
import Footer from "@/components/footer";
import Header from "@/components/header";
import VideoPreloader from "@/components/video_preloader";
import ScrollToTopButton from "@/components/scroll_to_top";
import Video from "./video";
import BelaMain from "@/img/gallery/Bela-Dimitrescu/Long-Hairs/Portraits/Bela-Human-Blonde.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${BelaMain.src}`;

export const generateMetadata = () => {
  return {
    title:
      "Bela Dimitrescu - Black Dress Human Blonde Long Hairs - Model Viewer",
    description:
      "Immerse yourself in the extraordinary world of Bela Dimitrescu Long Hairs Black Dress Human SCPs from Resident Evil Village, now featuring in our Model Viewer. Explore stunning animations that will leave you in awe.",
    keywords:
      "Bela Dimitrescu Model Viewer, Bela Dimitrescu SCPs, Bela Dimitrescu Black Dress Human Model Viewer, Bela Dimitrescu Black Dress Human Animations, Bela Dimitrescu Black Dress Human SCPs, SCPs Animations Bela Dimitrescu, Dimitrescu Daughters SCPs Animations, Bela Dimitrescu Fan Art SCPs, Bela Dimitrescu Animation Viewer, Bela Dimitrescu SCPs Models, Resident Evil Village SCPs Animations, Lady Dimitrescu's Daughters SCPs Models, Resident Evil 8 SCPs Animation Viewer, Dimitrescu Family SCPs Animations, Resident Evil Village SCPs Art, High Quality Dimitrescu Daughters SCPs Animations, RE8 SCPs Daughters Animations",
    openGraph: {
      title:
        "Bela Dimitrescu - Black Dress Human Blonde Long Hairs - Model Viewer",
      description:
        "Immerse yourself in the extraordinary world of Bela Dimitrescu Long Hairs Black Dress Human SCPs from Resident Evil Village, now featuring in our Model Viewer. Explore stunning animations that will leave you in awe.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/model-viewer/bela-dimitrescu/long-hairs/human-blonde",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title:
        "Bela Dimitrescu - Black Dress Human Blonde Long Hairs - Model Viewer",
      description:
        "Immerse yourself in the extraordinary world of Bela Dimitrescu Long Hairs Black Dress Human SCPs from Resident Evil Village, now featuring in our Model Viewer. Explore stunning animations that will leave you in awe.",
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

const BelaDimitrescuBlackModelViewer = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Bela Dimitrescu - Black Dress Human Blonde Long Hairs - Model Viewer",
    url: "https://dimitrescuwallpapers.vercel.app/model-viewer/bela-dimitrescu/long-hairs/human-blonde",
    description:
      "Immerse yourself in the extraordinary world of Bela Dimitrescu Long Hairs Black Dress Human SCPs from Resident Evil Village, now featuring in our Model Viewer. Explore stunning animations that will leave you in awe.",
    image: twittercardimg,
    author: {
      "@type": "Person",
      name: "DEXBTHO",
    },
    keywords:
      "Bela Dimitrescu Model Viewer, Bela Dimitrescu SCPs, Bela Dimitrescu Black Dress Human Model Viewer, Bela Dimitrescu Black Dress Human Animations, Bela Dimitrescu Black Dress Human SCPs, SCPs Animations Bela Dimitrescu, Dimitrescu Daughters SCPs Animations, Bela Dimitrescu Fan Art SCPs, Bela Dimitrescu Animation Viewer, Bela Dimitrescu SCPs Models, Resident Evil Village SCPs Animations, Lady Dimitrescu's Daughters SCPs Models, Resident Evil 8 SCPs Animation Viewer, Dimitrescu Family SCPs Animations, Resident Evil Village SCPs Art, High Quality Dimitrescu Daughters SCPs Animations, RE8 SCPs Daughters Animations",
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
                  Bela Dimitrescu <br /> Black Dress Human Blonde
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

export default BelaDimitrescuBlackModelViewer;
