import Link from "next/link";
import Image from "next/image";
import { JsonLd } from "react-schemaorg";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Preloader from "@/components/preloader";
import ScrollToTopButton from "@/components/scroll_to_top";
import DanielaMain from "@/img/gallery/Daniela-Dimitrescu/Crown/Portraits/Daniela-Black.jpg";
import DanielaBlack from "@/img/gallery/Daniela-Dimitrescu/Crown/Portraits/Daniela-Black.jpg";
import DanielaBlue from "@/img/gallery/Daniela-Dimitrescu/Crown/Portraits/Daniela-Blue.jpg";
import DanielaPurple from "@/img/gallery/Daniela-Dimitrescu/Crown/Portraits/Daniela-Purple.jpg";
import DanielaRed from "@/img/gallery/Daniela-Dimitrescu/Crown/Portraits/Daniela-Red.jpg";
import DanielaGreen from "@/img/gallery/Daniela-Dimitrescu/Crown/Portraits/Daniela-Green.jpg";
import DanielaWhite from "@/img/gallery/Daniela-Dimitrescu/Crown/Portraits/Daniela-White.jpg";
import DanielaPink from "@/img/gallery/Daniela-Dimitrescu/Crown/Portraits/Daniela-Pink.jpg";
import DanielaYellow from "@/img/gallery/Daniela-Dimitrescu/Crown/Portraits/Daniela-Yellow.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${DanielaMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Daniela Dimitrescu - Crown Model Viewer",
    description:
      "Thousands of Unique Daniela Dimitrescu Crown SCPs from Resident Evil Village. Immerse yourself in the extraordinary world of Daniela Dimitrescu Model Viewer SCPs, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
    keywords:
      "Daniela Dimitrescu Model Viewer SCPs, Dimitrescu Daughters Model Viewer SCPs, Daniela Dimitrescu Fan Art, Daniela Dimitrescu Pictures, Daniela Dimitrescu New Pictures, Daniela Dimitrescu Pics, Daniela Dimitrescu New Pics, Daniela Dimitrescu New Wallpaper, Daniela Dimitrescu New Model Viewer SCPs, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Model Viewer SCPs, Resident Evil 8 Daughters Images, Dimitrescu Family Model Viewer SCPs, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Model Viewer SCPs, HD Dimitrescu Daughters Model Viewer SCPs, RE8 Daughters Model Viewer SCPs",
    openGraph: {
      title: "Daniela Dimitrescu - Crown Model Viewer",
      description:
        "Thousands of Unique Daniela Dimitrescu Crown SCPs from Resident Evil Village. Immerse yourself in the extraordinary world of Daniela Dimitrescu Model Viewer SCPs, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Model Viewer SCPs",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/model-viewer/daniela-dimitrescu/crown",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Daniela Dimitrescu - Crown Model Viewer",
      description:
        "Thousands of Unique Daniela Dimitrescu Crown SCPs from Resident Evil Village. Immerse yourself in the extraordinary world of Daniela Dimitrescu Model Viewer SCPs, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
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

const DanielaDimitrescuModelViewerCrown = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Daniela Dimitrescu - Crown Model Viewer",
    url: "https://dimitrescuwallpapers.vercel.app/model-viewer/daniela-dimitrescu/crown",
    description:
      "Thousands of Unique Daniela Dimitrescu Crown SCPs from Resident Evil Village. Immerse yourself in the extraordinary world of Daniela Dimitrescu Model Viewer SCPs, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
    image: twittercardimg,
    author: {
      "@type": "Person",
      name: "DEXBTHO",
    },
    keywords:
      "Daniela Dimitrescu Model Viewer SCPs, Dimitrescu Daughters Model Viewer SCPs, Daniela Dimitrescu Fan Art, Daniela Dimitrescu Pictures, Daniela Dimitrescu New Pictures, Daniela Dimitrescu Pics, Daniela Dimitrescu New Pics, Daniela Dimitrescu New Wallpaper, Daniela Dimitrescu New Model Viewer SCPs, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Model Viewer SCPs, Resident Evil 8 Daughters Images, Dimitrescu Family Model Viewer SCPs, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Model Viewer SCPs, HD Dimitrescu Daughters Model Viewer SCPs, RE8 Daughters Model Viewer SCPs",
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
                <h1 className="gallery-headings">
                  Daniela Dimitrescu <br />
                  Crown Model Viewer
                </h1>
              </div>
            </div>
          </div>
        </div>
        {/* End Page Header */}
        {/* ======= Gallery Section ======= */}
        <section id="featured" className="featured">
          <div className="container-fluid">
            <div className="row gy-4 justify-content-center">
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Black Dress</h3>
                <div className="featured-item">
                  <Image
                    src={DanielaBlack}
                    className="img-fluid"
                    alt="Daniela Black"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/model-viewer/daniela-dimitrescu/crown/black-dress">
                      <Image
                        src={DanielaBlack}
                        className="img-fluid"
                        alt="Daniela Black"
                      />
                    </Link>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">White Dress</h3>
                <div className="featured-item">
                  <Image
                    src={DanielaWhite}
                    className="img-fluid"
                    alt="Daniela White"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/model-viewer/daniela-dimitrescu/crown/white-dress">
                      <Image
                        src={DanielaWhite}
                        className="img-fluid"
                        alt="Daniela White"
                      />
                    </Link>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Blue Dress</h3>
                <div className="featured-item">
                  <Image
                    src={DanielaBlue}
                    className="img-fluid"
                    alt="Daniela Blue"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/model-viewer/daniela-dimitrescu/crown/blue-dress">
                      <Image
                        src={DanielaBlue}
                        className="img-fluid"
                        alt="Daniela Blue"
                      />
                    </Link>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Green Dress</h3>
                <div className="featured-item">
                  <Image
                    src={DanielaGreen}
                    className="img-fluid"
                    alt="Daniela Green"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/model-viewer/daniela-dimitrescu/crown/green-dress">
                      <Image
                        src={DanielaGreen}
                        className="img-fluid"
                        alt="Daniela Green"
                      />
                    </Link>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Purple Dress</h3>
                <div className="featured-item">
                  <Image
                    src={DanielaPurple}
                    className="img-fluid"
                    alt="Daniela Purple"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/model-viewer/daniela-dimitrescu/crown/purple-dress">
                      <Image
                        src={DanielaPurple}
                        className="img-fluid"
                        alt="Daniela Purple"
                      />
                    </Link>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Red Dress</h3>
                <div className="featured-item">
                  <Image
                    src={DanielaRed}
                    className="img-fluid"
                    alt="Daniela Red"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/model-viewer/daniela-dimitrescu/crown/red-dress">
                      <Image
                        src={DanielaRed}
                        className="img-fluid"
                        alt="Daniela Red"
                      />
                    </Link>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Pink Dress</h3>
                <div className="featured-item">
                  <Image
                    src={DanielaPink}
                    className="img-fluid"
                    alt="Daniela Pink"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/model-viewer/daniela-dimitrescu/crown/pink-dress">
                      <Image
                        src={DanielaPink}
                        className="img-fluid"
                        alt="Daniela Pink"
                      />
                    </Link>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Yellow Dress</h3>
                <div className="featured-item">
                  <Image
                    src={DanielaYellow}
                    className="img-fluid"
                    alt="Daniela Yellow"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/model-viewer/daniela-dimitrescu/crown/yellow-dress">
                      <Image
                        src={DanielaYellow}
                        className="img-fluid"
                        alt="Daniela Yellow"
                      />
                    </Link>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
            </div>
          </div>
        </section>
        {/* End Gallery Section */}
      </main>
      {/* End #main */}
      <Footer />
      <ScrollToTopButton />
      <Preloader />
    </>
  );
};

export default DanielaDimitrescuModelViewerCrown;
