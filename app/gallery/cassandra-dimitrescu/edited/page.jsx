import Image from "next/image";
import { JsonLd } from "react-schemaorg";
import PreloaderWrapper from "@/components/preloader/PreloaderWrapper";
import LegacyPreloaderLink from "@/components/LegacyPreloader/LegacyPreloaderLink";
import CassandraMain from "@/img/gallery/Cassandra-Dimitrescu/Cassandra-Main-SM.jpg";
import CassandraBlack from "@/img/gallery/Cassandra-Dimitrescu/Edited/Cassandra-Black.jpg";
import CassandraGolden from "@/img/gallery/Cassandra-Dimitrescu/Edited/Cassandra-Golden.jpg";
import CassandraGreen from "@/img/gallery/Cassandra-Dimitrescu/Edited/Cassandra-Green.jpg";
import CassandraPink from "@/img/gallery/Cassandra-Dimitrescu/Edited/Cassandra-Pink.jpg";
import CassandraSilver from "@/img/gallery/Cassandra-Dimitrescu/Edited/Cassandra-Silver.jpg";
import CassandraPurple from "@/img/gallery/Cassandra-Dimitrescu/Edited/Cassandra-Purple.jpg";
import CassandraRed from "@/img/gallery/Cassandra-Dimitrescu/Edited/Cassandra-Red.jpg";
import CassandraWhite from "@/img/gallery/Cassandra-Dimitrescu/Edited/Cassandra-White.jpg";
import CassandraMix from "@/img/gallery/Cassandra-Dimitrescu/Edited/Cassandra-Mix.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${CassandraMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Cassandra Dimitrescu - Edited",
    description:
      "Discover Thousands of Stunning Cassandra Dimitrescu Edited Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    keywords:
      "Cassandra Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Cassandra Dimitrescu Fan Art, Cassandra Dimitrescu Pictures, Cassandra Dimitrescu New Pictures, Cassandra Dimitrescu Pics, Cassandra Dimitrescu New Pics, Cassandra Dimitrescu New Wallpaper, Cassandra Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
    openGraph: {
      title: "Cassandra Dimitrescu - Edited",
      description:
        "Discover Thousands of Stunning Cassandra Dimitrescu Edited Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/gallery/cassandra-dimitrescu/edited",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Cassandra Dimitrescu - Edited",
      description:
        "Discover Thousands of Stunning Cassandra Dimitrescu Edited Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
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

const CassandraDimitrescuEdited = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Cassandra Dimitrescu - Edited",
    url: "https://dimitrescuwallpapers.vercel.app/gallery/cassandra-dimitrescu/edited",
    description:
      "Discover Thousands of Stunning Cassandra Dimitrescu Edited Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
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
                  Cassandra Dimitrescu <br />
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
                    src={CassandraBlack}
                    className="img-fluid"
                    alt="Cassandra Black"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/edited/black-dress">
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
                <h3 className="text-center gallery-heading">Golden Dress</h3>
                <div className="featured-item">
                  <Image
                    src={CassandraGolden}
                    className="img-fluid"
                    alt="Cassandra Golden"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/edited/golden-dress">
                      <Image
                        src={CassandraGolden}
                        className="img-fluid"
                        alt="Cassandra Golden"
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
                    src={CassandraGreen}
                    className="img-fluid"
                    alt="Cassandra Green"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/edited/green-dress">
                      <Image
                        src={CassandraGreen}
                        className="img-fluid"
                        alt="Cassandra Green"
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
                    src={CassandraPink}
                    className="img-fluid"
                    alt="Cassandra Pink"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/edited/pink-dress">
                      <Image
                        src={CassandraPink}
                        className="img-fluid"
                        alt="Cassandra Pink"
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
                    alt="Cassandra Purple"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/edited/purple-dress">
                      <Image
                        src={CassandraPurple}
                        className="img-fluid"
                        alt="Cassandra Purple"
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
                    src={CassandraRed}
                    className="img-fluid"
                    alt="Cassandra Red"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/edited/red-dress">
                      <Image
                        src={CassandraRed}
                        className="img-fluid"
                        alt="Cassandra Red"
                      />
                    </LegacyPreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Silver Dress</h3>
                <div className="featured-item">
                  <Image
                    src={CassandraSilver}
                    className="img-fluid"
                    alt="Cassandra Silver"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/edited/silver-dress">
                      <Image
                        src={CassandraSilver}
                        className="img-fluid"
                        alt="Cassandra Silver"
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
                    src={CassandraWhite}
                    className="img-fluid"
                    alt="Cassandra White"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/edited/white-dress">
                      <Image
                        src={CassandraWhite}
                        className="img-fluid"
                        alt="Cassandra White"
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
                    <LegacyPreloaderLink href="/gallery/cassandra-dimitrescu/edited/mix">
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
            </div>
          </div>
        </section>
        {/* End Gallery Section */}
      </main>
      {/* End #main */}
    </PreloaderWrapper>
  );
};

export default CassandraDimitrescuEdited;
