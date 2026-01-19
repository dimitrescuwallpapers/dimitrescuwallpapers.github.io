import Image from "next/image";
import { JsonLd } from "react-schemaorg";
import PreloaderWrapper from "@/components/preloader/PreloaderWrapper";
import LegacyPreloaderLink from "@/components/LegacyPreloader/LegacyPreloaderLink";
import BelaMain from "@/img/gallery/Bela-Dimitrescu/Bela-Main.jpg";
import BelaOriginal from "@/img/gallery/Bela-Dimitrescu/Hoody/Landscapes/Bela-Original.jpg";
import BelaHuman from "@/img/gallery/Bela-Dimitrescu/Hoody/Landscapes/Bela-Human.jpg";
import BelaBlack from "@/img/gallery/Bela-Dimitrescu/Hoody/Landscapes/Bela-Black.jpg";
import BelaBlue from "@/img/gallery/Bela-Dimitrescu/Hoody/Landscapes/Bela-Blue.jpg";
import BelaPurple from "@/img/gallery/Bela-Dimitrescu/Hoody/Landscapes/Bela-Purple.jpg";
import BelaRed from "@/img/gallery/Bela-Dimitrescu/Hoody/Landscapes/Bela-Red.jpg";
import BelaGreen from "@/img/gallery/Bela-Dimitrescu/Hoody/Landscapes/Bela-Green.jpg";
import BelaWhite from "@/img/gallery/Bela-Dimitrescu/Hoody/Landscapes/Bela-White.jpg";
import BelaMix from "@/img/gallery/Bela-Dimitrescu/Hoody/Landscapes/Bela-Mix.jpg";
import BelaBrideBlack from "@/img/gallery/Bela-Dimitrescu/Hoody/Landscapes/Bela-Bride-Black.jpg";
import BelaBridePurple from "@/img/gallery/Bela-Dimitrescu/Hoody/Landscapes/Bela-Bride-Purple.jpg";
import BelaBrideRed from "@/img/gallery/Bela-Dimitrescu/Hoody/Landscapes/Bela-Bride-Red.jpg";
import BelaBrideWhite from "@/img/gallery/Bela-Dimitrescu/Hoody/Landscapes/Bela-Bride-White.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${BelaMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Bela Dimitrescu - Hoody Landscapes",
    description:
      "Discover Thousands of Stunning Bela Dimitrescu Landscape Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    keywords:
      "Bela Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Bela Dimitrescu Fan Art, Bela Dimitrescu Pictures, Bela Dimitrescu New Pictures, Bela Dimitrescu Pics, Bela Dimitrescu New Pics, Bela Dimitrescu New Wallpaper, Bela Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
    openGraph: {
      title: "Bela Dimitrescu - Hoody Landscapes",
      description:
        "Discover Thousands of Stunning Bela Dimitrescu Landscape Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/gallery/bela-dimitrescu/landscapes/hoody",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Bela Dimitrescu - Hoody Landscapes",
      description:
        "Discover Thousands of Stunning Bela Dimitrescu Landscape Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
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

const BelaDimitrescuLandscapes = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Bela Dimitrescu - Hoody Landscapes",
    url: "https://dimitrescuwallpapers.vercel.app/gallery/bela-dimitrescu/landscapes/hoody",
    description:
      "Discover Thousands of Stunning Bela Dimitrescu Landscape Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    image: twittercardimg,
    author: {
      "@type": "Person",
      name: "DEXBTHO",
    },
    keywords:
      "Bela Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Bela Dimitrescu Fan Art, Bela Dimitrescu Pictures, Bela Dimitrescu New Pictures, Bela Dimitrescu Pics, Bela Dimitrescu New Pics, Bela Dimitrescu New Wallpaper, Bela Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
  };

  return (
    <PreloaderWrapper
      isRouteChange={true}
      text="Bela Dimitrescu"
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
                  Bela Dimitrescu <br />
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
                    src={BelaOriginal}
                    className="img-fluid"
                    alt="Bela Original"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/landscapes/hoody/original">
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
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/landscapes/hoody/black-dress">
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
                <h3 className="text-center gallery-heading">Human Face</h3>
                <div className="featured-item">
                  <Image
                    src={BelaHuman}
                    className="img-fluid"
                    alt="Bela Black"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/landscapes/hoody/human">
                      <Image
                        src={BelaHuman}
                        className="img-fluid"
                        alt="Bela Black"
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
                    src={BelaWhite}
                    className="img-fluid"
                    alt="Bela White"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/landscapes/hoody/white-dress">
                      <Image
                        src={BelaWhite}
                        className="img-fluid"
                        alt="Bela White"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Blue Dress</h3>
                <div className="featured-item">
                  <Image src={BelaBlue} className="img-fluid" alt="Bela Blue" />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/landscapes/hoody/blue-dress">
                      <Image
                        src={BelaBlue}
                        className="img-fluid"
                        alt="Bela Blue"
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
                    src={BelaGreen}
                    className="img-fluid"
                    alt="Bela Green"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/landscapes/hoody/green-dress">
                      <Image
                        src={BelaGreen}
                        className="img-fluid"
                        alt="Bela Green"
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
                    src={BelaPurple}
                    className="img-fluid"
                    alt="Bela Purple"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/landscapes/hoody/purple-dress">
                      <Image
                        src={BelaPurple}
                        className="img-fluid"
                        alt="Bela Purple"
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
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/landscapes/hoody/red-dress">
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
                <h3 className="text-center gallery-heading mix">Mix</h3>
                <div className="featured-item">
                  <Image src={BelaMix} className="img-fluid" alt="Bela Mix" />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/landscapes/hoody/mix">
                      <Image
                        src={BelaMix}
                        className="img-fluid"
                        alt="Bela Mix"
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
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/landscapes/hoody/bride-dress-black">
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
                  Bride Dress Purple
                </h3>
                <div className="featured-item">
                  <Image
                    src={BelaBridePurple}
                    className="img-fluid"
                    alt="Bela Bride Purple"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/landscapes/hoody/bride-dress-purple">
                      <Image
                        src={BelaBridePurple}
                        className="img-fluid"
                        alt="Bela Bride Purple"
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
                    src={BelaBrideRed}
                    className="img-fluid"
                    alt="Bela Bride Red"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/landscapes/hoody/bride-dress-red">
                      <Image
                        src={BelaBrideRed}
                        className="img-fluid"
                        alt="Bela Bride Red"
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
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/landscapes/hoody/bride-dress-white">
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

export default BelaDimitrescuLandscapes;
