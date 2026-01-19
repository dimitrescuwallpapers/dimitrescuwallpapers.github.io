import Image from "next/image";
import { JsonLd } from "react-schemaorg";
import PreloaderWrapper from "@/components/preloader/PreloaderWrapper";
import LegacyPreloaderLink from "@/components/LegacyPreloader/LegacyPreloaderLink";
import BelaMain from "@/img/gallery/Bela-Dimitrescu/Bela-Main-SM.jpg";
import BelaBlack from "@/img/gallery/Bela-Dimitrescu/Edited/Bela-Black.jpg";
import BelaGolden from "@/img/gallery/Bela-Dimitrescu/Edited/Bela-Golden.jpg";
import BelaSilver from "@/img/gallery/Bela-Dimitrescu/Edited/Bela-Silver.jpg";
import BelaPurple from "@/img/gallery/Bela-Dimitrescu/Edited/Bela-Purple.jpg";
import BelaRed from "@/img/gallery/Bela-Dimitrescu/Edited/Bela-Red.jpg";
import BelaWhite from "@/img/gallery/Bela-Dimitrescu/Edited/Bela-White.jpg";
import BelaMix from "@/img/gallery/Bela-Dimitrescu/Edited/Bela-Mix.jpg";
import BelaBrideBlack from "@/img/gallery/Bela-Dimitrescu/Edited/Bela-Bride-Black.jpg";
import BelaBridePurple from "@/img/gallery/Bela-Dimitrescu/Edited/Bela-Bride-Purple.jpg";
import BelaBrideRed from "@/img/gallery/Bela-Dimitrescu/Edited/Bela-Bride-Red.jpg";
import BelaBrideGolden from "@/img/gallery/Bela-Dimitrescu/Edited/Bela-Bride-Golden.jpg";
import BelaBrideMix from "@/img/gallery/Bela-Dimitrescu/Edited/Bela-Bride-Mix.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${BelaMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Bela Dimitrescu - Edited",
    description:
      "Discover Thousands of Stunning Bela Dimitrescu Edited Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    keywords:
      "Bela Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Bela Dimitrescu Fan Art, Bela Dimitrescu Pictures, Bela Dimitrescu New Pictures, Bela Dimitrescu Pics, Bela Dimitrescu New Pics, Bela Dimitrescu New Wallpaper, Bela Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
    openGraph: {
      title: "Bela Dimitrescu - Edited",
      description:
        "Discover Thousands of Stunning Bela Dimitrescu Edited Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/gallery/bela-dimitrescu/edited",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Bela Dimitrescu - Edited",
      description:
        "Discover Thousands of Stunning Bela Dimitrescu Edited Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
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

const BelaDimitrescuEdited = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Bela Dimitrescu - Edited",
    url: "https://dimitrescuwallpapers.vercel.app/gallery/bela-dimitrescu/edited",
    description:
      "Discover Thousands of Stunning Bela Dimitrescu Edited Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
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
                  Bela Dimitrescu <br />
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
                    src={BelaBlack}
                    className="img-fluid"
                    alt="Bela Black"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/edited/black-dress">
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
                <h3 className="text-center gallery-heading">Purple Dress</h3>
                <div className="featured-item">
                  <Image
                    src={BelaPurple}
                    className="img-fluid"
                    alt="Bela Purple"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/edited/purple-dress">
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
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/edited/red-dress">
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
                <h3 className="text-center gallery-heading">White Dress</h3>
                <div className="featured-item">
                  <Image
                    src={BelaWhite}
                    className="img-fluid"
                    alt="Bela White"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/edited/white-dress">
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
                <h3 className="text-center gallery-heading bela-edited">Mix</h3>
                <div className="featured-item">
                  <Image src={BelaMix} className="img-fluid" alt="Bela Mix" />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/edited/mix">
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
                <h3 className="text-center gallery-heading">Golden Dress</h3>
                <div className="featured-item">
                  <Image
                    src={BelaGolden}
                    className="img-fluid"
                    alt="Bela Golden"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/edited/golden-dress">
                      <Image
                        src={BelaGolden}
                        className="img-fluid"
                        alt="Bela Golden"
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
                    src={BelaSilver}
                    className="img-fluid"
                    alt="Bela Silver"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/edited/silver-dress">
                      <Image
                        src={BelaSilver}
                        className="img-fluid"
                        alt="Bela Silver"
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
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/edited/bride-dress-black">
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
                  Bride Dress Golden
                </h3>
                <div className="featured-item">
                  <Image
                    src={BelaBrideGolden}
                    className="img-fluid"
                    alt="Bela Bride Golden"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/edited/bride-dress-golden">
                      <Image
                        src={BelaBrideGolden}
                        className="img-fluid"
                        alt="Bela Bride Golden"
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
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/edited/bride-dress-purple">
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
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/edited/bride-dress-red">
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
                <h3 className="text-center gallery-heading">Bride Dress Mix</h3>
                <div className="featured-item">
                  <Image
                    src={BelaBrideMix}
                    className="img-fluid"
                    alt="Bela Bride Mix"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/edited/bride-dress-mix">
                      <Image
                        src={BelaBrideMix}
                        className="img-fluid"
                        alt="Bela Bride Mix"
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

export default BelaDimitrescuEdited;
