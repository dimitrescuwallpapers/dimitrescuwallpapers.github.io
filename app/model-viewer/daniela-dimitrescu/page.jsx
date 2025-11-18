import Image from "next/image";
import { JsonLd } from "react-schemaorg";
import PreloaderWrapper from "@/components/preloader/PreloaderWrapper";
import PreloaderLink from "@/components/preloader/PreloaderLink";
import DanielaMain from "@/img/gallery/Daniela-Dimitrescu/Daniela-Main.jpg";
import DanielaHoody from "@/img/gallery/Daniela-Dimitrescu/Category/Hoody.jpg";
import DanielaCrown from "@/img/gallery/Daniela-Dimitrescu/Category/Crown.jpg";
import DanielaLongHairs from "@/img/gallery/Daniela-Dimitrescu/Category/Long-Hairs.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${DanielaMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Daniela Dimitrescu - Model Viewer SCPs Categories",
    description:
      "Discover Thousands of Stunning Daniela Dimitrescu Model Viewer SCPs from Resident Evil Village. Discover thousands of stunning Daniela Dimitrescu Model Viewer SCPs, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
    keywords:
      "Daniela Dimitrescu Model Viewer SCPs, Dimitrescu Daughters Model Viewer SCPs, Daniela Dimitrescu Fan Art, Daniela Dimitrescu Pictures, Daniela Dimitrescu New Pictures, Daniela Dimitrescu Pics, Daniela Dimitrescu New Pics, Daniela Dimitrescu New Wallpaper, Daniela Dimitrescu New Model Viewer SCPs, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Model Viewer SCPs, Resident Evil 8 Daughters Images, Dimitrescu Family Model Viewer SCPs, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Model Viewer SCPs, HD Dimitrescu Daughters Model Viewer SCPs, RE8 Daughters Model Viewer SCPs",
    openGraph: {
      title: "Daniela Dimitrescu - Model Viewer SCPs Categories",
      description:
        "Discover Thousands of Stunning Daniela Dimitrescu Model Viewer SCPs from Resident Evil Village. Discover thousands of stunning Daniela Dimitrescu Model Viewer SCPs, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Model Viewer SCPs",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/gallery/daniela-dimitrescu/model-viewer",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Daniela Dimitrescu - Model Viewer SCPs Categories",
      description:
        "Discover Thousands of Stunning Daniela Dimitrescu Model Viewer SCPs from Resident Evil Village. Discover thousands of stunning Daniela Dimitrescu Model Viewer SCPs, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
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

const DanielaDimitrescu = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Daniela Dimitrescu - Model Viewer SCPs Categories",
    url: "https://dimitrescuwallpapers.vercel.app/gallery/daniela-dimitrescu/model-viewer",
    description:
      "Discover Thousands of Stunning Daniela Dimitrescu Model Viewer SCPs from Resident Evil Village. Discover thousands of stunning Daniela Dimitrescu Model Viewer SCPs, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
    image: twittercardimg,
    author: {
      "@type": "Person",
      name: "DEXBTHO",
    },
    keywords:
      "Daniela Dimitrescu Model Viewer SCPs, Dimitrescu Daughters Model Viewer SCPs, Daniela Dimitrescu Fan Art, Daniela Dimitrescu Pictures, Daniela Dimitrescu New Pictures, Daniela Dimitrescu Pics, Daniela Dimitrescu New Pics, Daniela Dimitrescu New Wallpaper, Daniela Dimitrescu New Model Viewer SCPs, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Model Viewer SCPs, Resident Evil 8 Daughters Images, Dimitrescu Family Model Viewer SCPs, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Model Viewer SCPs, HD Dimitrescu Daughters Model Viewer SCPs, RE8 Daughters Model Viewer SCPs",
  };

  return (
    <PreloaderWrapper
      isRouteChange={true}
      text="Daniela Dimitrescu"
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
                  Daniela Dimitrescu <br />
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
                    src={DanielaHoody}
                    className="img-fluid"
                    alt="Daniela Hoody"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <PreloaderLink
                      href="/model-viewer/daniela-dimitrescu/hoody"
                      preloaderText="Daniela Dimitrescu"
                      preloaderText2="Hoody"
                      preloaderText3="Model Viewer"
                    >
                      <Image
                        src={DanielaHoody}
                        className="img-fluid"
                        alt="Daniela Hoody"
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
                    src={DanielaCrown}
                    className="img-fluid"
                    alt="Daniela Crown"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <PreloaderLink
                      href="/model-viewer/daniela-dimitrescu/crown"
                      preloaderText="Daniela Dimitrescu"
                      preloaderText2="Crown"
                      preloaderText3="Model Viewer"
                    >
                      <Image
                        src={DanielaCrown}
                        className="img-fluid"
                        alt="Daniela Crown"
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
                    src={DanielaLongHairs}
                    className="img-fluid"
                    alt="Daniela Long Hairs"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <PreloaderLink
                      href="/model-viewer/daniela-dimitrescu/long-hairs"
                      preloaderText="Daniela Dimitrescu"
                      preloaderText2="Long Hairs"
                      preloaderText3="Model Viewer"
                    >
                      <Image
                        src={DanielaLongHairs}
                        className="img-fluid"
                        alt="Daniela Long Hairs"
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

export default DanielaDimitrescu;
