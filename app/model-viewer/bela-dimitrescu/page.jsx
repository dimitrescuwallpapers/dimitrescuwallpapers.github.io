import Image from "next/image";
import { JsonLd } from "react-schemaorg";
import PreloaderWrapper from "@/components/preloader/PreloaderWrapper";
import PreloaderLink from "@/components/preloader/PreloaderLink";
import BelaMain from "@/img/gallery/Bela-Dimitrescu/Bela-Main.jpg";
import BelaHoody from "@/img/gallery/Bela-Dimitrescu/Category/Hoody.jpg";
import BelaCrown from "@/img/gallery/Bela-Dimitrescu/Category/Crown.jpg";
import BelaLongHairs from "@/img/gallery/Bela-Dimitrescu/Category/Long-Hairs.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${BelaMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Bela Dimitrescu - Model Viewer SCPs Categories",
    description:
      "Discover Thousands of Stunning Bela Dimitrescu Model Viewer SCPs from Resident Evil Village. Discover thousands of stunning Bela Dimitrescu Model Viewer SCPs, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
    keywords:
      "Bela Dimitrescu Model Viewer SCPs, Dimitrescu Daughters Model Viewer SCPs, Bela Dimitrescu Fan Art, Bela Dimitrescu Pictures, Bela Dimitrescu New Pictures, Bela Dimitrescu Pics, Bela Dimitrescu New Pics, Bela Dimitrescu New Wallpaper, Bela Dimitrescu New Model Viewer SCPs, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Model Viewer SCPs, Resident Evil 8 Daughters Images, Dimitrescu Family Model Viewer SCPs, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Model Viewer SCPs, HD Dimitrescu Daughters Model Viewer SCPs, RE8 Daughters Model Viewer SCPs",
    openGraph: {
      title: "Bela Dimitrescu - Model Viewer SCPs Categories",
      description:
        "Discover Thousands of Stunning Bela Dimitrescu Model Viewer SCPs from Resident Evil Village. Discover thousands of stunning Bela Dimitrescu Model Viewer SCPs, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Model Viewer SCPs",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/gallery/bela-dimitrescu/model-viewer",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Bela Dimitrescu - Model Viewer SCPs Categories",
      description:
        "Discover Thousands of Stunning Bela Dimitrescu Model Viewer SCPs from Resident Evil Village. Discover thousands of stunning Bela Dimitrescu Model Viewer SCPs, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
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

const BelaDimitrescu = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Bela Dimitrescu - Model Viewer SCPs Categories",
    url: "https://dimitrescuwallpapers.vercel.app/gallery/bela-dimitrescu/model-viewer",
    description:
      "Discover Thousands of Stunning Bela Dimitrescu Model Viewer SCPs from Resident Evil Village. Discover thousands of stunning Bela Dimitrescu Model Viewer SCPs, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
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
      text2="Model Viewer"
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
                  Categories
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
                <h3 className="text-center gallery-heading">Hoody</h3>
                <div className="featured-item">
                  <Image
                    src={BelaHoody}
                    className="img-fluid"
                    alt="Bela Hoody"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <PreloaderLink
                      href="/model-viewer/bela-dimitrescu/hoody"
                      preloaderText="Bela Dimitrescu"
                      preloaderText2="Hoody"
                      preloaderText3="Model Viewer"
                    >
                      <Image
                        src={BelaHoody}
                        className="img-fluid"
                        alt="Bela Hoody"
                      />
                    </PreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Crown</h3>
                <div className="featured-item">
                  <Image
                    src={BelaCrown}
                    className="img-fluid"
                    alt="Bela Crown"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <PreloaderLink
                      href="/model-viewer/bela-dimitrescu/crown"
                      preloaderText="Bela Dimitrescu"
                      preloaderText2="Crown"
                      preloaderText3="Model Viewer"
                    >
                      <Image
                        src={BelaCrown}
                        className="img-fluid"
                        alt="Bela Crown"
                      />
                    </PreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Long Hairs</h3>
                <div className="featured-item">
                  <Image
                    src={BelaLongHairs}
                    className="img-fluid"
                    alt="Bela Long Hairs"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <PreloaderLink
                      href="/model-viewer/bela-dimitrescu/long-hairs"
                      preloaderText="Bela Dimitrescu"
                      preloaderText2="Long Hairs"
                      preloaderText3="Model Viewer"
                    >
                      <Image
                        src={BelaLongHairs}
                        className="img-fluid"
                        alt="Bela Long Hairs"
                      />
                    </PreloaderLink>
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

export default BelaDimitrescu;
