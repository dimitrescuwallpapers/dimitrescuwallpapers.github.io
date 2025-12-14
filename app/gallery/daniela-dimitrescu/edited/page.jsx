import Image from "next/image";
import { JsonLd } from "react-schemaorg";
import PreloaderWrapper from "@/components/preloader/PreloaderWrapper";
import LegacyPreloaderLink from "@/components/LegacyPreloader/LegacyPreloaderLink";
import DanielaMain from "@/img/gallery/Daniela-Dimitrescu/Daniela-Main-SM.jpg";
import DanielaBlack from "@/img/gallery/Daniela-Dimitrescu/Edited/Daniela-Black.jpg";
import DanielaGolden from "@/img/gallery/Daniela-Dimitrescu/Edited/Daniela-Golden.jpg";
import DanielaSilver from "@/img/gallery/Daniela-Dimitrescu/Edited/Daniela-Silver.jpg";
import DanielaPurple from "@/img/gallery/Daniela-Dimitrescu/Edited/Daniela-Purple.jpg";
import DanielaRed from "@/img/gallery/Daniela-Dimitrescu/Edited/Daniela-Red.jpg";
import DanielaWhite from "@/img/gallery/Daniela-Dimitrescu/Edited/Daniela-White.jpg";
import DanielaMix from "@/img/gallery/Daniela-Dimitrescu/Edited/Daniela-Mix.jpg";
import DanielaBrideBlack from "@/img/gallery/Daniela-Dimitrescu/Edited/Daniela-Bride-Black.jpg";
import DanielaBridePurple from "@/img/gallery/Daniela-Dimitrescu/Edited/Daniela-Bride-Purple.jpg";
import DanielaBrideRed from "@/img/gallery/Daniela-Dimitrescu/Edited/Daniela-Bride-Red.jpg";
import DanielaBrideGolden from "@/img/gallery/Daniela-Dimitrescu/Edited/Daniela-Bride-Golden.jpg";
import DanielaBrideMix from "@/img/gallery/Daniela-Dimitrescu/Edited/Daniela-Bride-Mix.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${DanielaMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Daniela Dimitrescu - Edited",
    description:
      "Discover Thousands of Stunning Daniela Dimitrescu Edited Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    keywords:
      "Daniela Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Daniela Dimitrescu Fan Art, Daniela Dimitrescu Pictures, Daniela Dimitrescu New Pictures, Daniela Dimitrescu Pics, Daniela Dimitrescu New Pics, Daniela Dimitrescu New Wallpaper, Daniela Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
    openGraph: {
      title: "Daniela Dimitrescu - Edited",
      description:
        "Discover Thousands of Stunning Daniela Dimitrescu Edited Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/gallery/daniela-dimitrescu/edited",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Daniela Dimitrescu - Edited",
      description:
        "Discover Thousands of Stunning Daniela Dimitrescu Edited Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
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

const DanielaDimitrescuEdited = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Daniela Dimitrescu - Edited",
    url: "https://dimitrescuwallpapers.vercel.app/gallery/daniela-dimitrescu/edited",
    description:
      "Discover Thousands of Stunning Daniela Dimitrescu Edited Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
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
      text2="Edited"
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
                  Edited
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
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/edited/black-dress">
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
                <h3 className="text-center gallery-heading">Purple Dress</h3>
                <div className="featured-item">
                  <Image
                    src={DanielaPurple}
                    className="img-fluid"
                    alt="Daniela Purple"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/edited/purple-dress">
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
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/edited/red-dress">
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
                <h3 className="text-center gallery-heading">White Dress</h3>
                <div className="featured-item">
                  <Image
                    src={DanielaWhite}
                    className="img-fluid"
                    alt="Daniela White"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/edited/white-dress">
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
                <h3 className="text-center gallery-heading mix">Mix</h3>
                <div className="featured-item">
                  <Image
                    src={DanielaMix}
                    className="img-fluid"
                    alt="Daniela Mix"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/edited/mix">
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
                <h3 className="text-center gallery-heading">Golden Dress</h3>
                <div className="featured-item">
                  <Image
                    src={DanielaGolden}
                    className="img-fluid"
                    alt="Daniela Golden"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/edited/golden-dress">
                      <Image
                        src={DanielaGolden}
                        className="img-fluid"
                        alt="Daniela Golden"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading silver-dress">
                  Silver Dress
                </h3>
                <div className="featured-item">
                  <Image
                    src={DanielaSilver}
                    className="img-fluid"
                    alt="Daniela Silver"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/edited/silver-dress">
                      <Image
                        src={DanielaSilver}
                        className="img-fluid"
                        alt="Daniela Silver"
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
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/edited/bride-dress-black">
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
                  Bride Dress Golden
                </h3>
                <div className="featured-item">
                  <Image
                    src={DanielaBrideGolden}
                    className="img-fluid"
                    alt="Daniela Bride Golden"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/edited/bride-dress-golden">
                      <Image
                        src={DanielaBrideGolden}
                        className="img-fluid"
                        alt="Daniela Bride Golden"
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
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/edited/bride-dress-purple">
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
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/edited/bride-dress-red">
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
                <h3 className="text-center gallery-heading">Bride Dress Mix</h3>
                <div className="featured-item">
                  <Image
                    src={DanielaBrideMix}
                    className="img-fluid"
                    alt="Daniela Bride Mix"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/edited/bride-dress-mix">
                      <Image
                        src={DanielaBrideMix}
                        className="img-fluid"
                        alt="Daniela Bride Mix"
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

export default DanielaDimitrescuEdited;
