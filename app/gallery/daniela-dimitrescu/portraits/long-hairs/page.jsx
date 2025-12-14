import Image from "next/image";
import { JsonLd } from "react-schemaorg";
import PreloaderWrapper from "@/components/preloader/PreloaderWrapper";
import LegacyPreloaderLink from "@/components/LegacyPreloader/LegacyPreloaderLink";
import DanielaMain from "@/img/gallery/Daniela-Dimitrescu/Long-Hairs/Portraits/Daniela-Black-Red.jpg";
import DanielaOriginalBlonde from "@/img/gallery/Daniela-Dimitrescu/Long-Hairs/Portraits/Daniela-Original-Blonde.jpg";
import DanielaOriginalBrunette from "@/img/gallery/Daniela-Dimitrescu/Long-Hairs/Portraits/Daniela-Original-Brunette.jpg";
import DanielaOriginalRed from "@/img/gallery/Daniela-Dimitrescu/Long-Hairs/Portraits/Daniela-Original-Red.jpg";
import DanielaBlackBlonde from "@/img/gallery/Daniela-Dimitrescu/Long-Hairs/Portraits/Daniela-Black-Blonde.jpg";
import DanielaBlackBrunette from "@/img/gallery/Daniela-Dimitrescu/Long-Hairs/Portraits/Daniela-Black-Brunette.jpg";
import DanielaBlackRed from "@/img/gallery/Daniela-Dimitrescu/Long-Hairs/Portraits/Daniela-Black-Red.jpg";
import DanielaHumanBlonde from "@/img/gallery/Daniela-Dimitrescu/Long-Hairs/Portraits/Daniela-Human-Blonde.jpg";
import DanielaHumanBrunette from "@/img/gallery/Daniela-Dimitrescu/Long-Hairs/Portraits/Daniela-Human-Brunette.jpg";
import DanielaHumanRed from "@/img/gallery/Daniela-Dimitrescu/Long-Hairs/Portraits/Daniela-Human-Red.jpg";
import DanielaBlue from "@/img/gallery/Daniela-Dimitrescu/Long-Hairs/Portraits/Daniela-Blue.jpg";
import DanielaPurple from "@/img/gallery/Daniela-Dimitrescu/Long-Hairs/Portraits/Daniela-Purple.jpg";
import DanielaRed from "@/img/gallery/Daniela-Dimitrescu/Long-Hairs/Portraits/Daniela-Red.jpg";
import DanielaRedBloody from "@/img/gallery/Daniela-Dimitrescu/Long-Hairs/Portraits/Daniela-Red-Bloody.jpg";
import DanielaGreen from "@/img/gallery/Daniela-Dimitrescu/Long-Hairs/Portraits/Daniela-Green.jpg";
import DanielaWhiteBlonde from "@/img/gallery/Daniela-Dimitrescu/Long-Hairs/Portraits/Daniela-White-Blonde.jpg";
import DanielaWhiteBrunette from "@/img/gallery/Daniela-Dimitrescu/Long-Hairs/Portraits/Daniela-White-Brunette.jpg";
import DanielaWhiteRed from "@/img/gallery/Daniela-Dimitrescu/Long-Hairs/Portraits/Daniela-White-Red.jpg";
import DanielaPink from "@/img/gallery/Daniela-Dimitrescu/Long-Hairs/Portraits/Daniela-Pink.jpg";
import DanielaYellow from "@/img/gallery/Daniela-Dimitrescu/Long-Hairs/Portraits/Daniela-Yellow.jpg";
import DanielaMix from "@/img/gallery/Daniela-Dimitrescu/Long-Hairs/Portraits/Daniela-Mix.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${DanielaMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Daniela Dimitrescu - Long Hairs Portraits",
    description:
      "Discover Thousands of Stunning Daniela Dimitrescu Long Hairs Portrait Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    keywords:
      "Daniela Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Daniela Dimitrescu Fan Art, Daniela Dimitrescu Pictures, Daniela Dimitrescu New Pictures, Daniela Dimitrescu Pics, Daniela Dimitrescu New Pics, Daniela Dimitrescu New Wallpaper, Daniela Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
    openGraph: {
      title: "Daniela Dimitrescu - Long Hairs Portraits",
      description:
        "Discover Thousands of Stunning Daniela Dimitrescu Long Hairs Portrait Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/gallery/daniela-dimitrescu/portraits/long-hairs",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Daniela Dimitrescu - Long Hairs Portraits",
      description:
        "Discover Thousands of Stunning Daniela Dimitrescu Long Hairs Portrait Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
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
    name: "Daniela Dimitrescu - Long Hairs Portraits",
    url: "https://dimitrescuwallpapers.vercel.app/gallery/daniela-dimitrescu/portraits/long-hairs",
    description:
      "Discover Thousands of Stunning Daniela Dimitrescu Long Hairs Portrait Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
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
      text2="Long Hairs"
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
                  Long Hairs Portraits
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
                <h3 className="text-center gallery-heading original-blonde">
                  Original Dress Blonde
                </h3>
                <div className="featured-item">
                  <Image
                    src={DanielaOriginalBlonde}
                    className="img-fluid"
                    alt="Original Dress Blonde"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/long-hairs/original-blonde">
                      <Image
                        src={DanielaOriginalBlonde}
                        className="img-fluid"
                        alt="Original Dress Blonde"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">
                  Original Dress Brunette
                </h3>
                <div className="featured-item">
                  <Image
                    src={DanielaOriginalBrunette}
                    className="img-fluid"
                    alt="Original Dress Brunette"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/long-hairs/original-brunette">
                      <Image
                        src={DanielaOriginalBrunette}
                        className="img-fluid"
                        alt="Original Dress Brunette"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading original-red">
                  Original Dress Red
                </h3>
                <div className="featured-item">
                  <Image
                    src={DanielaOriginalRed}
                    className="img-fluid"
                    alt="Original Dress Red"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/long-hairs/original-red">
                      <Image
                        src={DanielaOriginalRed}
                        className="img-fluid"
                        alt="Original Dress Red"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">
                  Black Dress Blonde
                </h3>
                <div className="featured-item">
                  <Image
                    src={DanielaBlackBlonde}
                    className="img-fluid"
                    alt="Black Dress Blonde"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/long-hairs/black-dress-blonde">
                      <Image
                        src={DanielaBlackBlonde}
                        className="img-fluid"
                        alt="Black Dress Blonde"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">
                  Black Dress Brunette
                </h3>
                <div className="featured-item">
                  <Image
                    src={DanielaBlackBrunette}
                    className="img-fluid"
                    alt="Black Dress Brunette"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/long-hairs/black-dress-brunette">
                      <Image
                        src={DanielaBlackBrunette}
                        className="img-fluid"
                        alt="Black Dress Brunette"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading black-red">
                  Black Dress Red
                </h3>
                <div className="featured-item">
                  <Image
                    src={DanielaBlackRed}
                    className="img-fluid"
                    alt="Black Dress Red"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/long-hairs/black-dress-red">
                      <Image
                        src={DanielaBlackRed}
                        className="img-fluid"
                        alt="Black Dress Red"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading human-blonde">
                  Human Blonde
                </h3>
                <div className="featured-item">
                  <Image
                    src={DanielaHumanBlonde}
                    className="img-fluid"
                    alt="Human Blonde"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/long-hairs/human-blonde">
                      <Image
                        src={DanielaHumanBlonde}
                        className="img-fluid"
                        alt="Human Blonde"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Human Brunette</h3>
                <div className="featured-item">
                  <Image
                    src={DanielaHumanBrunette}
                    className="img-fluid"
                    alt="Human Brunette"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/long-hairs/human-brunette">
                      <Image
                        src={DanielaHumanBrunette}
                        className="img-fluid"
                        alt="Human Brunette"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading human-red">
                  Human Red
                </h3>
                <div className="featured-item">
                  <Image
                    src={DanielaHumanRed}
                    className="img-fluid"
                    alt="Human Red"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/long-hairs/human-red">
                      <Image
                        src={DanielaHumanRed}
                        className="img-fluid"
                        alt="Human Red"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">
                  White Dress Blonde
                </h3>
                <div className="featured-item">
                  <Image
                    src={DanielaWhiteBlonde}
                    className="img-fluid"
                    alt="White Dress Blonde"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/long-hairs/white-dress-blonde">
                      <Image
                        src={DanielaWhiteBlonde}
                        className="img-fluid"
                        alt="White Dress Blonde"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">
                  White Dress Brunette
                </h3>
                <div className="featured-item">
                  <Image
                    src={DanielaWhiteBrunette}
                    className="img-fluid"
                    alt="White Dress Brunette"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/long-hairs/white-dress-brunette">
                      <Image
                        src={DanielaWhiteBrunette}
                        className="img-fluid"
                        alt="White Dress Brunette"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading white-red">
                  White Dress Red
                </h3>
                <div className="featured-item">
                  <Image
                    src={DanielaWhiteRed}
                    className="img-fluid"
                    alt="White Dress Red"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/long-hairs/white-dress-red">
                      <Image
                        src={DanielaWhiteRed}
                        className="img-fluid"
                        alt="White Dress Red"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading red-long">
                  Red Dress
                </h3>
                <div className="featured-item">
                  <Image
                    src={DanielaRed}
                    className="img-fluid"
                    alt="Red Dress"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/long-hairs/red-dress">
                      <Image
                        src={DanielaRed}
                        className="img-fluid"
                        alt="Red Dress"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">
                  Red Dress Bloody
                </h3>
                <div className="featured-item">
                  <Image
                    src={DanielaRedBloody}
                    className="img-fluid"
                    alt="Red Dress Bloody"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/long-hairs/red-dress-bloody">
                      <Image
                        src={DanielaRedBloody}
                        className="img-fluid"
                        alt="Red Dress Bloody"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading blue-long">
                  Blue Dress
                </h3>
                <div className="featured-item">
                  <Image
                    src={DanielaBlue}
                    className="img-fluid"
                    alt="Blue Dress"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/long-hairs/blue-dress">
                      <Image
                        src={DanielaBlue}
                        className="img-fluid"
                        alt="Blue Dress"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading green-long">
                  Green Dress
                </h3>
                <div className="featured-item">
                  <Image
                    src={DanielaGreen}
                    className="img-fluid"
                    alt="Green Dress"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/long-hairs/green-dress">
                      <Image
                        src={DanielaGreen}
                        className="img-fluid"
                        alt="Green Dress"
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
                    alt="Purple Dress"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/long-hairs/purple-dress">
                      <Image
                        src={DanielaPurple}
                        className="img-fluid"
                        alt="Purple Dress"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading pink-long">
                  Pink Dress
                </h3>
                <div className="featured-item">
                  <Image
                    src={DanielaPink}
                    className="img-fluid"
                    alt="Pink Dress"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/long-hairs/pink-dress">
                      <Image
                        src={DanielaPink}
                        className="img-fluid"
                        alt="Pink Dress"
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
                    alt="Yellow Dress"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/long-hairs/yellow-dress">
                      <Image
                        src={DanielaYellow}
                        className="img-fluid"
                        alt="Yellow Dress"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading mix">Mix</h3>
                <div className="featured-item">
                  <Image src={DanielaMix} className="img-fluid" alt="Mix" />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/daniela-dimitrescu/portraits/long-hairs/mix">
                      <Image src={DanielaMix} className="img-fluid" alt="Mix" />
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
