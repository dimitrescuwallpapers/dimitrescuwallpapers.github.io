import Image from "next/image";
import { JsonLd } from "react-schemaorg";
import PreloaderWrapper from "@/components/preloader/PreloaderWrapper";
import LegacyPreloaderLink from "@/components/LegacyPreloader/LegacyPreloaderLink";
import CassandraMain from "@/img/gallery/Cassandra-Dimitrescu/Cassandra-Main-SM.jpg";
import CassandraOriginalBlonde from "@/img/gallery/Cassandra-Dimitrescu/Long-Hairs/Portraits/Cassandra-Original-Blonde.jpg";
import CassandraOriginalBrunette from "@/img/gallery/Cassandra-Dimitrescu/Long-Hairs/Portraits/Cassandra-Original-Brunette.jpg";
import CassandraOriginalRed from "@/img/gallery/Cassandra-Dimitrescu/Long-Hairs/Portraits/Cassandra-Original-Red.jpg";
import CassandraBlackBlonde from "@/img/gallery/Cassandra-Dimitrescu/Long-Hairs/Portraits/Cassandra-Black-Blonde.jpg";
import CassandraBlackBrunette from "@/img/gallery/Cassandra-Dimitrescu/Long-Hairs/Portraits/Cassandra-Black-Brunette.jpg";
import CassandraBlackRed from "@/img/gallery/Cassandra-Dimitrescu/Long-Hairs/Portraits/Cassandra-Black-Red.jpg";
import CassandraHumanBlonde from "@/img/gallery/Cassandra-Dimitrescu/Long-Hairs/Portraits/Cassandra-Human-Blonde.jpg";
import CassandraHumanBrunette from "@/img/gallery/Cassandra-Dimitrescu/Long-Hairs/Portraits/Cassandra-Human-Brunette.jpg";
import CassandraHumanRed from "@/img/gallery/Cassandra-Dimitrescu/Long-Hairs/Portraits/Cassandra-Human-Red.jpg";
import CassandraBlue from "@/img/gallery/Cassandra-Dimitrescu/Long-Hairs/Portraits/Cassandra-Blue.jpg";
import CassandraPurple from "@/img/gallery/Cassandra-Dimitrescu/Long-Hairs/Portraits/Cassandra-Purple.jpg";
import CassandraRed from "@/img/gallery/Cassandra-Dimitrescu/Long-Hairs/Portraits/Cassandra-Red.jpg";
import CassandraRedBloody from "@/img/gallery/Cassandra-Dimitrescu/Long-Hairs/Portraits/Cassandra-Red-Bloody.jpg";
import CassandraGreen from "@/img/gallery/Cassandra-Dimitrescu/Long-Hairs/Portraits/Cassandra-Green.jpg";
import CassandraWhiteBlonde from "@/img/gallery/Cassandra-Dimitrescu/Long-Hairs/Portraits/Cassandra-White-Blonde.jpg";
import CassandraWhiteBrunette from "@/img/gallery/Cassandra-Dimitrescu/Long-Hairs/Portraits/Cassandra-White-Brunette.jpg";
import CassandraWhiteRed from "@/img/gallery/Cassandra-Dimitrescu/Long-Hairs/Portraits/Cassandra-White-Red.jpg";
import CassandraPink from "@/img/gallery/Cassandra-Dimitrescu/Long-Hairs/Portraits/Cassandra-Pink.jpg";
import CassandraYellow from "@/img/gallery/Cassandra-Dimitrescu/Long-Hairs/Portraits/Cassandra-Yellow.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${CassandraMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Cassandra Dimitrescu - Long Hairs Portraits",
    description:
      "Discover Thousands of Stunning Cassandra Dimitrescu Long Hairs Portrait Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    keywords:
      "Cassandra Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Cassandra Dimitrescu Fan Art, Cassandra Dimitrescu Pictures, Cassandra Dimitrescu New Pictures, Cassandra Dimitrescu Pics, Cassandra Dimitrescu New Pics, Cassandra Dimitrescu New Wallpaper, Cassandra Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
    openGraph: {
      title: "Cassandra Dimitrescu - Long Hairs Portraits",
      description:
        "Discover Thousands of Stunning Cassandra Dimitrescu Long Hairs Portrait Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/gallery/cassandra-dimitrescu/portraits/long-hairs",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Cassandra Dimitrescu - Long Hairs Portraits",
      description:
        "Discover Thousands of Stunning Cassandra Dimitrescu Long Hairs Portrait Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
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

const CassandraDimitrescuPortraits = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Cassandra Dimitrescu - Long Hairs Portraits",
    url: "https://dimitrescuwallpapers.vercel.app/gallery/cassandra-dimitrescu/portraits/long-hairs",
    description:
      "Discover Thousands of Stunning Cassandra Dimitrescu Long Hairs Portrait Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    image: twittercardimg,
    author: {
      "@type": "Person",
      name: "DEXBTHO",
    },
    keywords:
      "Cassandra Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Cassandra Dimitrescu Fan Art, Cassandra Dimitrescu Pictures, Cassandra Dimitrescu New Pictures, Cassandra Dimitrescu Pics, Cassandra Dimitrescu New Pics, Cassandra Dimitrescu New Wallpaper, Cassandra Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
  };

  return (
    <PreloaderWrapper
      isRouteChange={true}
      text="Cassandra Dimitrescu"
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
                  Cassandra Dimitrescu <br />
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
                    src={CassandraOriginalBlonde}
                    className="img-fluid"
                    alt="Original Dress Blonde"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/portraits/long-hairs/original-blonde">
                      <Image
                        src={CassandraOriginalBlonde}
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
                    src={CassandraOriginalBrunette}
                    className="img-fluid"
                    alt="Original Dress Brunette"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/portraits/long-hairs/original-brunette">
                      <Image
                        src={CassandraOriginalBrunette}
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
                    src={CassandraOriginalRed}
                    className="img-fluid"
                    alt="Original Dress Red"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/portraits/long-hairs/original-red">
                      <Image
                        src={CassandraOriginalRed}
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
                    src={CassandraBlackBlonde}
                    className="img-fluid"
                    alt="Black Dress Blonde"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/portraits/long-hairs/black-dress-blonde">
                      <Image
                        src={CassandraBlackBlonde}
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
                    src={CassandraBlackBrunette}
                    className="img-fluid"
                    alt="Black Dress Brunette"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/portraits/long-hairs/black-dress-brunette">
                      <Image
                        src={CassandraBlackBrunette}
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
                    src={CassandraBlackRed}
                    className="img-fluid"
                    alt="Black Dress Red"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/portraits/long-hairs/black-dress-red">
                      <Image
                        src={CassandraBlackRed}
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
                    src={CassandraHumanBlonde}
                    className="img-fluid"
                    alt="Human Blonde"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/portraits/long-hairs/human-blonde">
                      <Image
                        src={CassandraHumanBlonde}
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
                    src={CassandraHumanBrunette}
                    className="img-fluid"
                    alt="Human Brunette"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/portraits/long-hairs/human-brunette">
                      <Image
                        src={CassandraHumanBrunette}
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
                    src={CassandraHumanRed}
                    className="img-fluid"
                    alt="Human Red"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/portraits/long-hairs/human-red">
                      <Image
                        src={CassandraHumanRed}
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
                    src={CassandraWhiteBlonde}
                    className="img-fluid"
                    alt="White Dress Blonde"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/portraits/long-hairs/white-dress-blonde">
                      <Image
                        src={CassandraWhiteBlonde}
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
                    src={CassandraWhiteBrunette}
                    className="img-fluid"
                    alt="White Dress Brunette"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/portraits/long-hairs/white-dress-brunette">
                      <Image
                        src={CassandraWhiteBrunette}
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
                    src={CassandraWhiteRed}
                    className="img-fluid"
                    alt="White Dress Red"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/portraits/long-hairs/white-dress-red">
                      <Image
                        src={CassandraWhiteRed}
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
                  <Image
                    src={CassandraRed}
                    className="img-fluid"
                    alt="Red Dress"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/portraits/long-hairs/red-dress">
                      <Image
                        src={CassandraRed}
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
                    src={CassandraRedBloody}
                    className="img-fluid"
                    alt="Red Dress Bloody"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/portraits/long-hairs/red-dress-bloody">
                      <Image
                        src={CassandraRedBloody}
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
                    src={CassandraBlue}
                    className="img-fluid"
                    alt="Blue Dress"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/portraits/long-hairs/blue-dress">
                      <Image
                        src={CassandraBlue}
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
                    src={CassandraGreen}
                    className="img-fluid"
                    alt="Green Dress"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/portraits/long-hairs/green-dress">
                      <Image
                        src={CassandraGreen}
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
                    src={CassandraPurple}
                    className="img-fluid"
                    alt="Purple Dress"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/portraits/long-hairs/purple-dress">
                      <Image
                        src={CassandraPurple}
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
                    src={CassandraPink}
                    className="img-fluid"
                    alt="Pink Dress"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/portraits/long-hairs/pink-dress">
                      <Image
                        src={CassandraPink}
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
                    src={CassandraYellow}
                    className="img-fluid"
                    alt="Yellow Dress"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/portraits/long-hairs/yellow-dress">
                      <Image
                        src={CassandraYellow}
                        className="img-fluid"
                        alt="Yellow Dress"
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

export default CassandraDimitrescuPortraits;
