import Image from "next/image";
import { JsonLd } from "react-schemaorg";
import PreloaderWrapper from "@/components/preloader/PreloaderWrapper";
import LegacyPreloaderLink from "@/components/LegacyPreloader/LegacyPreloaderLink";
import DanielaMain from "@/img/gallery/Daniela-Dimitrescu/Daniela-Main.jpg";
import DanielaOriginal from "@/img/gallery/Daniela-Dimitrescu/Hoody/Landscapes/Daniela-Original.jpg";
import DanielaBlack from "@/img/gallery/Daniela-Dimitrescu/Hoody/Landscapes/Daniela-Black.jpg";
import DanielaHuman from "@/img/gallery/Daniela-Dimitrescu/Hoody/Landscapes/Daniela-Human.jpg";
import DanielaBlue from "@/img/gallery/Daniela-Dimitrescu/Hoody/Landscapes/Daniela-Blue.jpg";
import DanielaPurple from "@/img/gallery/Daniela-Dimitrescu/Hoody/Landscapes/Daniela-Purple.jpg";
import DanielaRed from "@/img/gallery/Daniela-Dimitrescu/Hoody/Landscapes/Daniela-Red.jpg";
import DanielaGreen from "@/img/gallery/Daniela-Dimitrescu/Hoody/Landscapes/Daniela-Green.jpg";
import DanielaWhite from "@/img/gallery/Daniela-Dimitrescu/Hoody/Landscapes/Daniela-White.jpg";
import DanielaMix from "@/img/gallery/Daniela-Dimitrescu/Hoody/Landscapes/Daniela-Mix.jpg";
import DanielaBrideBlack from "@/img/gallery/Daniela-Dimitrescu/Hoody/Landscapes/Daniela-Bride-Black.jpg";
import DanielaBridePurple from "@/img/gallery/Daniela-Dimitrescu/Hoody/Landscapes/Daniela-Bride-Purple.jpg";
import DanielaBrideRed from "@/img/gallery/Daniela-Dimitrescu/Hoody/Landscapes/Daniela-Bride-Red.jpg";
import DanielaBrideWhite from "@/img/gallery/Daniela-Dimitrescu/Hoody/Landscapes/Daniela-Bride-White.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${DanielaMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Daniela Dimitrescu - Hoody Landscapes",
    description:
      "Discover Thousands of Stunning Daniela Dimitrescu Landscape Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    keywords:
      "Daniela Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Daniela Dimitrescu Fan Art, Daniela Dimitrescu Pictures, Daniela Dimitrescu New Pictures, Daniela Dimitrescu Pics, Daniela Dimitrescu New Pics, Daniela Dimitrescu New Wallpaper, Daniela Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
    openGraph: {
      title: "Daniela Dimitrescu - Hoody Landscapes",
      description:
        "Discover Thousands of Stunning Daniela Dimitrescu Landscape Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/gallery/daniela-dimitrescu/landscapes/hoody",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Daniela Dimitrescu - Hoody Landscapes",
      description:
        "Discover Thousands of Stunning Daniela Dimitrescu Landscape Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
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

const DanielaDimitrescuLandscapes = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Daniela Dimitrescu - Hoody Landscapes",
    url: "https://dimitrescuwallpapers.vercel.app/gallery/daniela-dimitrescu/landscapes/hoody",
    description:
      "Discover Thousands of Stunning Daniela Dimitrescu Landscape Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    image: twittercardimg,
    author: {
      "@type": "Person",
      name: "DEXBTHO",
    },
    keywords:
      "Daniela Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Daniela Dimitrescu Fan Art, Daniela Dimitrescu Pictures, Daniela Dimitrescu New Pictures, Daniela Dimitrescu Pics, Daniela Dimitrescu New Pics, Daniela Dimitrescu New Wallpaper, Daniela Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
  };

  return (
    <PreloaderWrapper
      isRouteChange={true}
      text="Daniela Dimitrescu"
      text2="Hoody"
      text3="Landscapes"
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
                  Hoody Landscapes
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
                    src={DanielaOriginal}
                    className="img-fluid"
                    alt="Daniela Original"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/landscapes/hoody/original">
                      <Image
                        src={DanielaOriginal}
                        className="img-fluid"
                        alt="Daniela Original"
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
                    src={DanielaBlack}
                    className="img-fluid"
                    alt="Daniela Black"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/landscapes/hoody/black-dress">
                      <Image
                        src={DanielaBlack}
                        className="img-fluid"
                        alt="Daniela Black"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Human Face</h3>
                <div className="featured-item">
                  <Image
                    src={DanielaHuman}
                    className="img-fluid"
                    alt="Daniela Black"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/landscapes/hoody/human">
                      <Image
                        src={DanielaHuman}
                        className="img-fluid"
                        alt="Daniela Black"
                      />
                    </LegacyPreloaderLink>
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
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/landscapes/hoody/white-dress">
                      <Image
                        src={DanielaWhite}
                        className="img-fluid"
                        alt="Daniela White"
                      />
                    </LegacyPreloaderLink>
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
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/landscapes/hoody/blue-dress">
                      <Image
                        src={DanielaBlue}
                        className="img-fluid"
                        alt="Daniela Blue"
                      />
                    </LegacyPreloaderLink>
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
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/landscapes/hoody/green-dress">
                      <Image
                        src={DanielaGreen}
                        className="img-fluid"
                        alt="Daniela Green"
                      />
                    </LegacyPreloaderLink>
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
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/landscapes/hoody/purple-dress">
                      <Image
                        src={DanielaPurple}
                        className="img-fluid"
                        alt="Daniela Purple"
                      />
                    </LegacyPreloaderLink>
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
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/landscapes/hoody/red-dress">
                      <Image
                        src={DanielaRed}
                        className="img-fluid"
                        alt="Daniela Red"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading mix">Mix</h3>
                <div className="featured-item">
                  <Image
                    src={DanielaMix}
                    className="img-fluid"
                    alt="Daniela Mix"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/landscapes/hoody/mix">
                      <Image
                        src={DanielaMix}
                        className="img-fluid"
                        alt="Daniela Mix"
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
                    src={DanielaBrideBlack}
                    className="img-fluid"
                    alt="Daniela Bride Black"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/landscapes/hoody/bride-dress-black">
                      <Image
                        src={DanielaBrideBlack}
                        className="img-fluid"
                        alt="Daniela Bride Black"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">
                  Bride Dress Purple
                </h3>
                <div className="featured-item">
                  <Image
                    src={DanielaBridePurple}
                    className="img-fluid"
                    alt="Daniela Bride Purple"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/landscapes/hoody/bride-dress-purple">
                      <Image
                        src={DanielaBridePurple}
                        className="img-fluid"
                        alt="Daniela Bride Purple"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Bride Dress Red</h3>
                <div className="featured-item">
                  <Image
                    src={DanielaBrideRed}
                    className="img-fluid"
                    alt="Daniela Bride Red"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/landscapes/hoody/bride-dress-red">
                      <Image
                        src={DanielaBrideRed}
                        className="img-fluid"
                        alt="Daniela Bride Red"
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
                    src={DanielaBrideWhite}
                    className="img-fluid"
                    alt="Daniela Bride White"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/landscapes/hoody/bride-dress-white">
                      <Image
                        src={DanielaBrideWhite}
                        className="img-fluid"
                        alt="Daniela Bride White"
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

export default DanielaDimitrescuLandscapes;
