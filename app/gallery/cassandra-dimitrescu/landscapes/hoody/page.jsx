import Image from "next/image";
import { JsonLd } from "react-schemaorg";
import PreloaderWrapper from "@/components/preloader/PreloaderWrapper";
import LegacyPreloaderLink from "@/components/LegacyPreloader/LegacyPreloaderLink";
import CassandraMain from "@/img/gallery/Cassandra-Dimitrescu/Cassandra-Main.jpg";
import CassandraOriginal from "@/img/gallery/Cassandra-Dimitrescu/Hoody/Landscapes/Cassandra-Original.jpg";
import CassandraBlack from "@/img/gallery/Cassandra-Dimitrescu/Hoody/Landscapes/Cassandra-Black.jpg";
import CassandraHuman from "@/img/gallery/Cassandra-Dimitrescu/Hoody/Landscapes/Cassandra-Human.jpg";
import CassandraMix from "@/img/gallery/Cassandra-Dimitrescu/Hoody/Landscapes/Cassandra-Mix.jpg";
import CassandraBrideBlack from "@/img/gallery/Cassandra-Dimitrescu/Hoody/Landscapes/Cassandra-Bride-Black.jpg";
import CassandraBridePurple from "@/img/gallery/Cassandra-Dimitrescu/Hoody/Landscapes/Cassandra-Bride-Purple.jpg";
import CassandraBrideRed from "@/img/gallery/Cassandra-Dimitrescu/Hoody/Landscapes/Cassandra-Bride-Red.jpg";
import CassandraBrideWhite from "@/img/gallery/Cassandra-Dimitrescu/Hoody/Landscapes/Cassandra-Bride-White.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${CassandraMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Cassandra Dimitrescu - Hoody Landscapes",
    description:
      "Discover Thousands of Stunning Cassandra Dimitrescu Landscape Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    keywords:
      "Cassandra Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Cassandra Dimitrescu Fan Art, Cassandra Dimitrescu Pictures, Cassandra Dimitrescu New Pictures, Cassandra Dimitrescu Pics, Cassandra Dimitrescu New Pics, Cassandra Dimitrescu New Wallpaper, Cassandra Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
    openGraph: {
      title: "Cassandra Dimitrescu - Hoody Landscapes",
      description:
        "Discover Thousands of Stunning Cassandra Dimitrescu Landscape Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/gallery/cassandra-dimitrescu/landscapes/hoody",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Cassandra Dimitrescu - Hoody Landscapes",
      description:
        "Discover Thousands of Stunning Cassandra Dimitrescu Landscape Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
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

const CassandraDimitrescuLandscapes = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Cassandra Dimitrescu - Hoody Landscapes",
    url: "https://dimitrescuwallpapers.vercel.app/gallery/cassandra-dimitrescu/landscapes/hoody",
    description:
      "Discover Thousands of Stunning Cassandra Dimitrescu Landscape Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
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
                  Cassandra Dimitrescu <br />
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
                    src={CassandraOriginal}
                    className="img-fluid"
                    alt="Cassandra Original"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/landscapes/hoody/original">
                      <Image
                        src={CassandraOriginal}
                        className="img-fluid"
                        alt="Cassandra Original"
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
                    src={CassandraBlack}
                    className="img-fluid"
                    alt="Cassandra Black"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/landscapes/hoody/black-dress">
                      <Image
                        src={CassandraBlack}
                        className="img-fluid"
                        alt="Cassandra Black"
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
                    src={CassandraHuman}
                    className="img-fluid"
                    alt="Cassandra Black"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/landscapes/hoody/human">
                      <Image
                        src={CassandraHuman}
                        className="img-fluid"
                        alt="Cassandra Black"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Mix</h3>
                <div className="featured-item">
                  <Image
                    src={CassandraMix}
                    className="img-fluid"
                    alt="Cassandra Mix"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/landscapes/hoody/mix">
                      <Image
                        src={CassandraMix}
                        className="img-fluid"
                        alt="Cassandra Mix"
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
                    src={CassandraBrideBlack}
                    className="img-fluid"
                    alt="Cassandra Bride Black"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/landscapes/hoody/bride-dress-black">
                      <Image
                        src={CassandraBrideBlack}
                        className="img-fluid"
                        alt="Cassandra Bride Black"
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
                    src={CassandraBridePurple}
                    className="img-fluid"
                    alt="Cassandra Bride Purple"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/landscapes/hoody/bride-dress-purple">
                      <Image
                        src={CassandraBridePurple}
                        className="img-fluid"
                        alt="Cassandra Bride Purple"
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
                    src={CassandraBrideRed}
                    className="img-fluid"
                    alt="Cassandra Bride Red"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/landscapes/hoody/bride-dress-red">
                      <Image
                        src={CassandraBrideRed}
                        className="img-fluid"
                        alt="Cassandra Bride Red"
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
                    src={CassandraBrideWhite}
                    className="img-fluid"
                    alt="Cassandra Bride White"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/landscapes/hoody/bride-dress-white">
                      <Image
                        src={CassandraBrideWhite}
                        className="img-fluid"
                        alt="Cassandra Bride White"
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

export default CassandraDimitrescuLandscapes;
