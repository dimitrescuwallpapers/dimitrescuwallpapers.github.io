import Image from "next/image";
import { JsonLd } from "react-schemaorg";
import PreloaderWrapper from "@/components/preloader/PreloaderWrapper";
import LegacyPreloaderLink from "@/components/LegacyPreloader/LegacyPreloaderLink";
import BelaMain from "@/img/gallery/Bela-Dimitrescu/Bela-Main.jpg";
import BelaBlack from "@/img/gallery/Bela-Dimitrescu/Hoody/Portraits/Bela-Black.jpg";
import BelaOriginal from "@/img/gallery/Bela-Dimitrescu/Hoody/Portraits/Bela-Original.jpg";
import BelaRed from "@/img/gallery/Bela-Dimitrescu/Hoody/Portraits/Bela-Red.jpg";
import BelaGhost from "@/img/gallery/Bela-Dimitrescu/Hoody/Portraits/Bela-Ghost.jpg";
import BelaBrideBlack from "@/img/gallery/Bela-Dimitrescu/Hoody/Portraits/Bela-Bride-Black.jpg";
import BelaBrideWhite from "@/img/gallery/Bela-Dimitrescu/Hoody/Portraits/Bela-Bride-White.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${BelaMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Bela Dimitrescu - Hoody Model Viewer",
    description:
      "Discover Thousands of Stunning Bela Dimitrescu SCPs from Resident Evil Village. Discover thousands of stunning Bela Dimitrescu Model Viewer SCPs, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
    keywords:
      "Bela Dimitrescu Model Viewer SCPs, Dimitrescu Daughters Model Viewer SCPs, Bela Dimitrescu Fan Art, Bela Dimitrescu Pictures, Bela Dimitrescu New Pictures, Bela Dimitrescu Pics, Bela Dimitrescu New Pics, Bela Dimitrescu New Wallpaper, Bela Dimitrescu New Model Viewer SCPs, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Model Viewer SCPs, Resident Evil 8 Daughters Images, Dimitrescu Family Model Viewer SCPs, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Model Viewer SCPs, HD Dimitrescu Daughters Model Viewer SCPs, RE8 Daughters Model Viewer SCPs",
    openGraph: {
      title: "Bela Dimitrescu - Hoody Model Viewer",
      description:
        "Discover Thousands of Stunning Bela Dimitrescu SCPs from Resident Evil Village. Discover thousands of stunning Bela Dimitrescu Model Viewer SCPs, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Model Viewer SCPs",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/model-viewer/bela-dimitrescu/hoody",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Bela Dimitrescu - Hoody Model Viewer",
      description:
        "Discover Thousands of Stunning Bela Dimitrescu SCPs from Resident Evil Village. Discover thousands of stunning Bela Dimitrescu Model Viewer SCPs, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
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

const BelaDimitrescuModelViewerHoody = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Bela Dimitrescu - Hoody Model Viewer",
    url: "https://dimitrescuwallpapers.vercel.app/model-viewer/bela-dimitrescu/hoody",
    description:
      "Discover Thousands of Stunning Bela Dimitrescu SCPs from Resident Evil Village. Discover thousands of stunning Bela Dimitrescu Model Viewer SCPs, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
    image: twittercardimg,
    author: {
      "@type": "Person",
      name: "DEXBTHO",
    },
    keywords:
      "Bela Dimitrescu Model Viewer SCPs, Dimitrescu Daughters Model Viewer SCPs, Bela Dimitrescu Fan Art, Bela Dimitrescu Pictures, Bela Dimitrescu New Pictures, Bela Dimitrescu Pics, Bela Dimitrescu New Pics, Bela Dimitrescu New Wallpaper, Bela Dimitrescu New Model Viewer SCPs, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Model Viewer SCPs, Resident Evil 8 Daughters Images, Dimitrescu Family Model Viewer SCPs, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Model Viewer SCPs, HD Dimitrescu Daughters Model Viewer SCPs, RE8 Daughters Model Viewer SCPs",
  };

  return (
    <PreloaderWrapper
      isRouteChange={true}
      text="Bela Dimitrescu"
      text2="Hoody"
      text3="Model Viewer"
    >
      <JsonLd item={websiteSchema} />
      <main id="main" data-aos="fade-up" data-aos-delay={150}>
        {/* ======= End Page Header ======= */}
        <div className="page-header d-flex align-items-center">
          <div className="container position-relative">
            <div className="row d-flex justify-content-center">
              <div className="col-lg-6 text-center">
                <h1 className="gallery-headings">
                  Bela Dimitrescu <br />
                  Hoody Model Viewer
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
                <h3 className="text-center gallery-heading">Original</h3>
                <div className="featured-item">
                  <Image
                    src={BelaOriginal}
                    className="img-fluid"
                    alt="Bela Original"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/model-viewer/bela-dimitrescu/hoody/original">
                      <Image
                        src={BelaOriginal}
                        className="img-fluid"
                        alt="Bela Original"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Black Dress</h3>
                <div className="featured-item">
                  <Image
                    src={BelaBlack}
                    className="img-fluid"
                    alt="Bela Black"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/model-viewer/bela-dimitrescu/hoody/black-dress">
                      <Image
                        src={BelaBlack}
                        className="img-fluid"
                        alt="Bela Black"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Red Dress</h3>
                <div className="featured-item">
                  <Image src={BelaRed} className="img-fluid" alt="Bela Red" />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/model-viewer/bela-dimitrescu/hoody/red-dress">
                      <Image
                        src={BelaRed}
                        className="img-fluid"
                        alt="Bela Red"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Ghost</h3>
                <div className="featured-item">
                  <Image
                    src={BelaGhost}
                    className="img-fluid"
                    alt="Bela Ghost"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/model-viewer/bela-dimitrescu/hoody/ghost">
                      <Image
                        src={BelaGhost}
                        className="img-fluid"
                        alt="Bela Ghost"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">
                  Bride Dress Black
                </h3>
                <div className="featured-item">
                  <Image
                    src={BelaBrideBlack}
                    className="img-fluid"
                    alt="Bela Bride Black"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/model-viewer/bela-dimitrescu/hoody/bride-dress-black">
                      <Image
                        src={BelaBrideBlack}
                        className="img-fluid"
                        alt="Bela Bride Black"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">
                  Bride Dress White
                </h3>
                <div className="featured-item">
                  <Image
                    src={BelaBrideWhite}
                    className="img-fluid"
                    alt="Bela Bride White"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/model-viewer/bela-dimitrescu/hoody/bride-dress-white">
                      <Image
                        src={BelaBrideWhite}
                        className="img-fluid"
                        alt="Bela Bride White"
                      />
                    </LegacyPreloaderLink>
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
    </PreloaderWrapper>
  );
};

export default BelaDimitrescuModelViewerHoody;
