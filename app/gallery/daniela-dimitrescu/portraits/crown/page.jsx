import Image from "next/image";
import { JsonLd } from "react-schemaorg";
import PreloaderWrapper from "@/components/preloader/PreloaderWrapper";
import LegacyPreloaderLink from "@/components/LegacyPreloader/LegacyPreloaderLink";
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
    title: "Daniela Dimitrescu - Crown Portraits",
    description:
      "Discover Thousands of Stunning Daniela Dimitrescu Crown Portrait Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    keywords:
      "Daniela Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Daniela Dimitrescu Fan Art, Daniela Dimitrescu Pictures, Daniela Dimitrescu New Pictures, Daniela Dimitrescu Pics, Daniela Dimitrescu New Pics, Daniela Dimitrescu New Wallpaper, Daniela Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
    openGraph: {
      title: "Daniela Dimitrescu - Crown Portraits",
      description:
        "Discover Thousands of Stunning Daniela Dimitrescu Crown Portrait Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/gallery/daniela-dimitrescu/portraits/crown",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Daniela Dimitrescu - Crown Portraits",
      description:
        "Discover Thousands of Stunning Daniela Dimitrescu Crown Portrait Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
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

const DanielaDimitrescuPortraits = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Daniela Dimitrescu - Crown Portraits",
    url: "https://dimitrescuwallpapers.vercel.app/gallery/daniela-dimitrescu/portraits/crown",
    description:
      "Discover Thousands of Stunning Daniela Dimitrescu Crown Portrait Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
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
      text2="Crown"
      text3="Portraits"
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
                  Crown Portraits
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
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/crown/black-dress">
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
                <h3 className="text-center gallery-heading">White Dress</h3>
                <div className="featured-item">
                  <Image
                    src={DanielaWhite}
                    className="img-fluid"
                    alt="Daniela White"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/crown/white-dress">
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
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/crown/blue-dress">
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
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/crown/green-dress">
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
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/crown/purple-dress">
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
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/crown/red-dress">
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
                <h3 className="text-center gallery-heading">Pink Dress</h3>
                <div className="featured-item">
                  <Image
                    src={DanielaPink}
                    className="img-fluid"
                    alt="Daniela Pink"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/crown/pink-dress">
                      <Image
                        src={DanielaPink}
                        className="img-fluid"
                        alt="Daniela Pink"
                      />
                    </LegacyPreloaderLink>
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
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/crown/yellow-dress">
                      <Image
                        src={DanielaYellow}
                        className="img-fluid"
                        alt="Daniela Yellow"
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

export default DanielaDimitrescuPortraits;
