import Image from "next/image";
import { JsonLd } from "react-schemaorg";
import PreloaderWrapper from "@/components/preloader/PreloaderWrapper";
import PreloaderLink from "@/components/preloader/PreloaderLink";
import Bela from "@/img/gallery/Bela-Dimitrescu/Bela.webp";
import Cassandra from "@/img/gallery/Cassandra-Dimitrescu/Cassandra.webp";
import Daniela from "@/img/gallery/Daniela-Dimitrescu/Daniela.webp";
import DanielaMain from "@/img/gallery/Daniela-Dimitrescu/Daniela-Main.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${DanielaMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Dimitrescu Wallpapers - Gallery",
    description:
      "Discover Thousands of Stunning Dimitrescu Wallpapers from Resident Evil Village. Featuring Bela Dimitrescu Wallpapers, Cassandra Dimitrescu Wallpapers, and Daniela Dimitrescu Wallpapers, our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    keywords:
      "Bela Dimitrescu Wallpapers, Cassandra Dimitrescu Wallpapers, Daniela Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
    openGraph: {
      title: "Dimitrescu Wallpapers - Gallery",
      description:
        "Discover Thousands of Stunning Dimitrescu Wallpapers from Resident Evil Village. Featuring Bela Dimitrescu Wallpapers, Cassandra Dimitrescu Wallpapers, and Daniela Dimitrescu Wallpapers, our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/gallery",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Dimitrescu Wallpapers - Gallery",
      description:
        "Discover Thousands of Stunning Dimitrescu Wallpapers from Resident Evil Village. Featuring Bela Dimitrescu Wallpapers, Cassandra Dimitrescu Wallpapers, and Daniela Dimitrescu Wallpapers, our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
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

const GalleryPage = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Dimitrescu Wallpapers - Gallery",
    url: "https://dimitrescuwallpapers.vercel.app/gallery",
    description:
      "Discover Thousands of Stunning Dimitrescu Wallpapers from Resident Evil Village. Featuring Bela Dimitrescu Wallpapers, Cassandra Dimitrescu Wallpapers, and Daniela Dimitrescu Wallpapers, our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    image: twittercardimg,
    author: {
      "@type": "Person",
      name: "DEXBTHO",
    },
    keywords:
      "Bela Dimitrescu Wallpapers, Cassandra Dimitrescu Wallpapers, Daniela Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
  };

  return (
    <PreloaderWrapper isRouteChange={true} text="Gallery">
      <JsonLd item={websiteSchema} />
      <main id="main">
        {/* ======= End Page Header ======= */}
        <div className="page-header d-flex align-items-center">
          <div className="container position-relative">
            <div className="row d-flex justify-content-center">
              <div className="col-lg-6 text-center">
                <h2 className="gallery-heading">Gallery</h2>
              </div>
            </div>
          </div>
        </div>
        {/* End Page Header */}
        {/* ======= Featured Section ======= */}
        <section id="featured" className="featured">
          <div className="container-fluid">
            <div className="row gy-4 justify-content-center">
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-headings bela-gallery-heading">
                  Bela Dimitrescu
                </h3>
                <div className="featured-item">
                  <Image
                    src={Bela}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt=""
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <PreloaderLink
                      href="/gallery/bela-dimitrescu"
                      preloaderText="Bela Dimitrescu"
                    >
                      <Image
                        src={Bela}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt=""
                      />
                    </PreloaderLink>
                  </div>
                </div>
              </div>
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-headings">
                  Cassandra Dimitrescu
                </h3>
                <div className="featured-item">
                  <Image
                    src={Cassandra}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt=""
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <PreloaderLink
                      href="/gallery/cassandra-dimitrescu"
                      preloaderText="Cassandra Dimitrescu"
                    >
                      <Image
                        src={Cassandra}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt=""
                      />
                    </PreloaderLink>
                  </div>
                </div>
              </div>
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-headings">
                  Daniela Dimitrescu
                </h3>
                <div className="featured-item">
                  <Image
                    src={Daniela}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt=""
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <PreloaderLink
                      href="/gallery/daniela-dimitrescu"
                      preloaderText="Daniela Dimitrescu"
                    >
                      <Image
                        src={Daniela}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt=""
                      />
                    </PreloaderLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* End #main */}
      </main>
    </PreloaderWrapper>
  );
};

export default GalleryPage;
