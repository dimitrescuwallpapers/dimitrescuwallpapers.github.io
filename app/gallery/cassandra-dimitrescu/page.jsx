import Image from "next/image";
import { JsonLd } from "react-schemaorg";
import PreloaderWrapper from "@/components/preloader/PreloaderWrapper";
import PreloaderLink from "@/components/preloader/PreloaderLink";
import CassandraMain from "@/img/gallery/Cassandra-Dimitrescu/Cassandra-Main.jpg";
import CassandraPortrait from "@/img/gallery/Cassandra-Dimitrescu/Gallery/Cassandra-Portrait.jpg";
import CassandraLandscape from "@/img/gallery/Cassandra-Dimitrescu/Gallery/Cassandra-Landscape.jpg";
import CassandraEdited from "@/img/gallery/Cassandra-Dimitrescu/Gallery/Cassandra-Edited.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${CassandraMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Cassandra Dimitrescu - Wallpapers",
    description:
      "Discover Thousands of Stunning Cassandra Dimitrescu Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    keywords:
      "Cassandra Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Cassandra Dimitrescu Fan Art, Cassandra Dimitrescu Pictures, Cassandra Dimitrescu New Pictures, Cassandra Dimitrescu Pics, Cassandra Dimitrescu New Pics, Cassandra Dimitrescu New Wallpaper, Cassandra Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
    openGraph: {
      title: "Cassandra Dimitrescu - Wallpapers",
      description:
        "Discover Thousands of Stunning Cassandra Dimitrescu Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/gallery/cassandra-dimitrescu",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Cassandra Dimitrescu - Wallpapers",
      description:
        "Discover Thousands of Stunning Cassandra Dimitrescu Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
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

const CassandraDimitrescu = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Cassandra Dimitrescu - Wallpapers",
    url: "https://dimitrescuwallpapers.vercel.app/gallery/cassandra-dimitrescu",
    description:
      "Discover Thousands of Stunning Cassandra Dimitrescu Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    image: twittercardimg,
    author: {
      "@type": "Person",
      name: "DEXBTHO",
    },
    keywords:
      "Cassandra Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Cassandra Dimitrescu Fan Art, Cassandra Dimitrescu Pictures, Cassandra Dimitrescu New Pictures, Cassandra Dimitrescu Pics, Cassandra Dimitrescu New Pics, Cassandra Dimitrescu New Wallpaper, Cassandra Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
  };

  return (
    <PreloaderWrapper isRouteChange={true} text="Cassandra Dimitrescu">
      <JsonLd item={websiteSchema} />
      <main id="main" data-aos="fade-up" data-aos-delay={150}>
        {/* ======= End Page Header ======= */}
        <div className="page-header d-flex align-items-center">
          <div className="container position-relative">
            <div className="row d-flex justify-content-center">
              <div className="col-lg-6 text-center">
                <h1 className="gallery-headings">Cassandra Dimitrescu</h1>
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
                <h3 className="text-center gallery-heading">Portraits</h3>
                <div className="featured-item">
                  <Image
                    src={CassandraPortrait}
                    className="img-fluid"
                    alt="Cassandra Portrait"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <PreloaderLink
                      href="/gallery/cassandra-dimitrescu/portraits"
                      preloaderText="Cassandra Dimitrescu"
                      preloaderText2="Portraits"
                    >
                      <Image
                        src={CassandraPortrait}
                        className="img-fluid"
                        alt="Cassandra Portrait"
                      />
                    </PreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Landscapes</h3>
                <div className="featured-item">
                  <Image
                    src={CassandraLandscape}
                    className="img-fluid"
                    alt="Cassandra Landscape"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <PreloaderLink
                      href="/gallery/cassandra-dimitrescu/landscapes"
                      preloaderText="Cassandra Dimitrescu"
                      preloaderText2="Landscapes"
                    >
                      <Image
                        src={CassandraLandscape}
                        className="img-fluid"
                        alt="Cassandra Landscape"
                      />
                    </PreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Edited</h3>
                <div className="featured-item">
                  <Image
                    src={CassandraEdited}
                    className="img-fluid"
                    alt="Cassandra Edited"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <PreloaderLink
                      href="/gallery/cassandra-dimitrescu/edited"
                      preloaderText="Cassandra Dimitrescu"
                      preloaderText2="Edited"
                    >
                      <Image
                        src={CassandraEdited}
                        className="img-fluid"
                        alt="Cassandra Edited"
                      />
                    </PreloaderLink>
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

export default CassandraDimitrescu;
