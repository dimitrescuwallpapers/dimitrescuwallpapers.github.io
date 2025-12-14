import Image from "next/image";
import { JsonLd } from "react-schemaorg";
import PreloaderWrapper from "@/components/preloader/PreloaderWrapper";
import LegacyPreloaderLink from "@/components/LegacyPreloader/LegacyPreloaderLink";
import BelaMain from "@/img/gallery/Bela-Dimitrescu/Long-Hairs/Portraits/Bela-Black-Blonde.jpg";
import BelaOriginalBlonde from "@/img/gallery/Bela-Dimitrescu/Long-Hairs/Portraits/Bela-Original-Blonde.jpg";
import BelaOriginalBrunette from "@/img/gallery/Bela-Dimitrescu/Long-Hairs/Portraits/Bela-Original-Brunette.jpg";
import BelaOriginalRed from "@/img/gallery/Bela-Dimitrescu/Long-Hairs/Portraits/Bela-Original-Red.jpg";
import BelaBlackBlonde from "@/img/gallery/Bela-Dimitrescu/Long-Hairs/Portraits/Bela-Black-Blonde.jpg";
import BelaBlackBrunette from "@/img/gallery/Bela-Dimitrescu/Long-Hairs/Portraits/Bela-Black-Brunette.jpg";
import BelaBlackRed from "@/img/gallery/Bela-Dimitrescu/Long-Hairs/Portraits/Bela-Black-Red.jpg";
import BelaHumanBlonde from "@/img/gallery/Bela-Dimitrescu/Long-Hairs/Portraits/Bela-Human-Blonde.jpg";
import BelaHumanBrunette from "@/img/gallery/Bela-Dimitrescu/Long-Hairs/Portraits/Bela-Human-Brunette.jpg";
import BelaHumanRed from "@/img/gallery/Bela-Dimitrescu/Long-Hairs/Portraits/Bela-Human-Red.jpg";
import BelaBlue from "@/img/gallery/Bela-Dimitrescu/Long-Hairs/Portraits/Bela-Blue.jpg";
import BelaPurple from "@/img/gallery/Bela-Dimitrescu/Long-Hairs/Portraits/Bela-Purple.jpg";
import BelaRed from "@/img/gallery/Bela-Dimitrescu/Long-Hairs/Portraits/Bela-Red.jpg";
import BelaRedBloody from "@/img/gallery/Bela-Dimitrescu/Long-Hairs/Portraits/Bela-Red-Bloody.jpg";
import BelaGreen from "@/img/gallery/Bela-Dimitrescu/Long-Hairs/Portraits/Bela-Green.jpg";
import BelaWhiteBlonde from "@/img/gallery/Bela-Dimitrescu/Long-Hairs/Portraits/Bela-White-Blonde.jpg";
import BelaWhiteBrunette from "@/img/gallery/Bela-Dimitrescu/Long-Hairs/Portraits/Bela-White-Brunette.jpg";
import BelaWhiteRed from "@/img/gallery/Bela-Dimitrescu/Long-Hairs/Portraits/Bela-White-Red.jpg";
import BelaPink from "@/img/gallery/Bela-Dimitrescu/Long-Hairs/Portraits/Bela-Pink.jpg";
import BelaYellow from "@/img/gallery/Bela-Dimitrescu/Long-Hairs/Portraits/Bela-Yellow.jpg";
import BelaMix from "@/img/gallery/Bela-Dimitrescu/Long-Hairs/Portraits/Bela-Mix.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${BelaMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Bela Dimitrescu - Long Hairs Portraits",
    description:
      "Discover Thousands of Stunning Bela Dimitrescu Long Hairs Portrait Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    keywords:
      "Bela Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Bela Dimitrescu Fan Art, Bela Dimitrescu Pictures, Bela Dimitrescu New Pictures, Bela Dimitrescu Pics, Bela Dimitrescu New Pics, Bela Dimitrescu New Wallpaper, Bela Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
    openGraph: {
      title: "Bela Dimitrescu - Long Hairs Portraits",
      description:
        "Discover Thousands of Stunning Bela Dimitrescu Long Hairs Portrait Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/gallery/bela-dimitrescu/portraits/long-hairs",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Bela Dimitrescu - Long Hairs Portraits",
      description:
        "Discover Thousands of Stunning Bela Dimitrescu Long Hairs Portrait Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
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

const BelaDimitrescuPortraits = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Bela Dimitrescu - Long Hairs Portraits",
    url: "https://dimitrescuwallpapers.vercel.app/gallery/bela-dimitrescu/portraits/long-hairs",
    description:
      "Discover Thousands of Stunning Bela Dimitrescu Long Hairs Portrait Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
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
                  Bela Dimitrescu <br />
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
                    src={BelaOriginalBlonde}
                    className="img-fluid"
                    alt="Original Dress Blonde"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/portraits/long-hairs/original-blonde">
                      <Image
                        src={BelaOriginalBlonde}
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
                    src={BelaOriginalBrunette}
                    className="img-fluid"
                    alt="Original Dress Brunette"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/portraits/long-hairs/original-brunette">
                      <Image
                        src={BelaOriginalBrunette}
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
                    src={BelaOriginalRed}
                    className="img-fluid"
                    alt="Original Dress Red"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/portraits/long-hairs/original-red">
                      <Image
                        src={BelaOriginalRed}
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
                    src={BelaBlackBlonde}
                    className="img-fluid"
                    alt="Black Dress Blonde"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/portraits/long-hairs/black-dress-blonde">
                      <Image
                        src={BelaBlackBlonde}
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
                    src={BelaBlackBrunette}
                    className="img-fluid"
                    alt="Black Dress Brunette"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/portraits/long-hairs/black-dress-brunette">
                      <Image
                        src={BelaBlackBrunette}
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
                    src={BelaBlackRed}
                    className="img-fluid"
                    alt="Black Dress Red"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/portraits/long-hairs/black-dress-red">
                      <Image
                        src={BelaBlackRed}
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
                    src={BelaHumanBlonde}
                    className="img-fluid"
                    alt="Human Blonde"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/portraits/long-hairs/human-blonde">
                      <Image
                        src={BelaHumanBlonde}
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
                    src={BelaHumanBrunette}
                    className="img-fluid"
                    alt="Human Brunette"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/portraits/long-hairs/human-brunette">
                      <Image
                        src={BelaHumanBrunette}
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
                    src={BelaHumanRed}
                    className="img-fluid"
                    alt="Human Red"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/portraits/long-hairs/human-red">
                      <Image
                        src={BelaHumanRed}
                        className="img-fluid"
                        alt="Human Red"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading white-blonde">
                  White Dress Blonde
                </h3>
                <div className="featured-item">
                  <Image
                    src={BelaWhiteBlonde}
                    className="img-fluid"
                    alt="White Dress Blonde"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/portraits/long-hairs/white-dress-blonde">
                      <Image
                        src={BelaWhiteBlonde}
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
                    src={BelaWhiteBrunette}
                    className="img-fluid"
                    alt="White Dress Brunette"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/portraits/long-hairs/white-dress-brunette">
                      <Image
                        src={BelaWhiteBrunette}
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
                    src={BelaWhiteRed}
                    className="img-fluid"
                    alt="White Dress Red"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/portraits/long-hairs/white-dress-red">
                      <Image
                        src={BelaWhiteRed}
                        className="img-fluid"
                        alt="White Dress Red"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading red-long">
                  Red Dress
                </h3>
                <div className="featured-item">
                  <Image src={BelaRed} className="img-fluid" alt="Red Dress" />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/portraits/long-hairs/red-dress">
                      <Image
                        src={BelaRed}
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
                    src={BelaRedBloody}
                    className="img-fluid"
                    alt="Red Dress Bloody"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/portraits/long-hairs/red-dress-bloody">
                      <Image
                        src={BelaRedBloody}
                        className="img-fluid"
                        alt="Red Dress Bloody"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading blue-long">
                  Blue Dress
                </h3>
                <div className="featured-item">
                  <Image
                    src={BelaBlue}
                    className="img-fluid"
                    alt="Blue Dress"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/portraits/long-hairs/blue-dress">
                      <Image
                        src={BelaBlue}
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
                    src={BelaGreen}
                    className="img-fluid"
                    alt="Green Dress"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/portraits/long-hairs/green-dress">
                      <Image
                        src={BelaGreen}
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
                    src={BelaPurple}
                    className="img-fluid"
                    alt="Purple Dress"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/portraits/long-hairs/purple-dress">
                      <Image
                        src={BelaPurple}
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
                    src={BelaPink}
                    className="img-fluid"
                    alt="Pink Dress"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/portraits/long-hairs/pink-dress">
                      <Image
                        src={BelaPink}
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
                    src={BelaYellow}
                    className="img-fluid"
                    alt="Yellow Dress"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/portraits/long-hairs/yellow-dress">
                      <Image
                        src={BelaYellow}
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
                  <Image src={BelaMix} className="img-fluid" alt="Mix" />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/bela-dimitrescu/portraits/long-hairs/mix">
                      <Image src={BelaMix} className="img-fluid" alt="Mix" />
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

export default BelaDimitrescuPortraits;
