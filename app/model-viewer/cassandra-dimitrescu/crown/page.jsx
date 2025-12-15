import LegacyPreloaderLink from "@/components/LegacyPreloader/LegacyPreloaderLink";
import Image from "next/image";
import { JsonLd } from "react-schemaorg";
import PreloaderWrapper from "@/components/preloader/PreloaderWrapper";
import CassandraMain from "@/img/gallery/Cassandra-Dimitrescu/Crown/Portraits/Cassandra-Black.jpg";
import CassandraBlack from "@/img/gallery/Cassandra-Dimitrescu/Crown/Portraits/Cassandra-Black.jpg";
import CassandraBlue from "@/img/gallery/Cassandra-Dimitrescu/Crown/Portraits/Cassandra-Blue.jpg";
import CassandraPurple from "@/img/gallery/Cassandra-Dimitrescu/Crown/Portraits/Cassandra-Purple.jpg";
import CassandraRed from "@/img/gallery/Cassandra-Dimitrescu/Crown/Portraits/Cassandra-Red.jpg";
import CassandraGreen from "@/img/gallery/Cassandra-Dimitrescu/Crown/Portraits/Cassandra-Green.jpg";
import CassandraWhite from "@/img/gallery/Cassandra-Dimitrescu/Crown/Portraits/Cassandra-White.jpg";
import CassandraPink from "@/img/gallery/Cassandra-Dimitrescu/Crown/Portraits/Cassandra-Pink.jpg";
import CassandraYellow from "@/img/gallery/Cassandra-Dimitrescu/Crown/Portraits/Cassandra-Yellow.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${CassandraMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Cassandra Dimitrescu - Crown Model Viewer",
    description:
      "Discover Thousands of Stunning Cassandra Dimitrescu Crown SCPs from Resident Evil Village. Discover thousands of stunning Cassandra Dimitrescu Model Viewer SCPs, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
    keywords:
      "Cassandra Dimitrescu Model Viewer SCPs, Dimitrescu Daughters Model Viewer SCPs, Cassandra Dimitrescu Fan Art, Cassandra Dimitrescu Pictures, Cassandra Dimitrescu New Pictures, Cassandra Dimitrescu Pics, Cassandra Dimitrescu New Pics, Cassandra Dimitrescu New Wallpaper, Cassandra Dimitrescu New Model Viewer SCPs, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Model Viewer SCPs, Resident Evil 8 Daughters Images, Dimitrescu Family Model Viewer SCPs, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Model Viewer SCPs, HD Dimitrescu Daughters Model Viewer SCPs, RE8 Daughters Model Viewer SCPs",
    openGraph: {
      title: "Cassandra Dimitrescu - Crown Model Viewer",
      description:
        "Discover Thousands of Stunning Cassandra Dimitrescu Crown SCPs from Resident Evil Village. Discover thousands of stunning Cassandra Dimitrescu Model Viewer SCPs, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Model Viewer SCPs",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/model-viewer/cassandra-dimitrescu/crown",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Cassandra Dimitrescu - Crown Model Viewer",
      description:
        "Discover Thousands of Stunning Cassandra Dimitrescu Crown SCPs from Resident Evil Village. Discover thousands of stunning Cassandra Dimitrescu Model Viewer SCPs, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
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

const CassandraDimitrescuModelViewerCrown = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Cassandra Dimitrescu - Crown Model Viewer",
    url: "https://dimitrescuwallpapers.vercel.app/model-viewer/cassandra-dimitrescu/crown",
    description:
      "Discover Thousands of Stunning Cassandra Dimitrescu Crown SCPs from Resident Evil Village. Discover thousands of stunning Cassandra Dimitrescu Model Viewer SCPs, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
    image: twittercardimg,
    author: {
      "@type": "Person",
      name: "DEXBTHO",
    },
    keywords:
      "Cassandra Dimitrescu Model Viewer SCPs, Dimitrescu Daughters Model Viewer SCPs, Cassandra Dimitrescu Fan Art, Cassandra Dimitrescu Pictures, Cassandra Dimitrescu New Pictures, Cassandra Dimitrescu Pics, Cassandra Dimitrescu New Pics, Cassandra Dimitrescu New Wallpaper, Cassandra Dimitrescu New Model Viewer SCPs, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Model Viewer SCPs, Resident Evil 8 Daughters Images, Dimitrescu Family Model Viewer SCPs, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Model Viewer SCPs, HD Dimitrescu Daughters Model Viewer SCPs, RE8 Daughters Model Viewer SCPs",
  };

  return (
    <PreloaderWrapper
      isRouteChange={true}
      text="Cassandra Dimitrescu"
      text2="Crown"
      text3="Model Viewer"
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
                  Crown Model Viewer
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
                    <LegacyPreloaderLink href="/model-viewer/cassandra-dimitrescu/crown/black-dress">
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
                <h3 className="text-center gallery-heading">White Dress</h3>
                <div className="featured-item">
                  <Image
                    src={CassandraWhite}
                    className="img-fluid"
                    alt="Cassandra White"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/model-viewer/cassandra-dimitrescu/crown/white-dress">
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
                <h3 className="text-center gallery-heading">Blue Dress</h3>
                <div className="featured-item">
                  <Image
                    src={CassandraBlue}
                    className="img-fluid"
                    alt="Cassandra Blue"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/model-viewer/cassandra-dimitrescu/crown/blue-dress">
                      <Image
                        src={CassandraBlue}
                        className="img-fluid"
                        alt="Cassandra Blue"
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
                    <LegacyPreloaderLink href="/model-viewer/cassandra-dimitrescu/crown/green-dress">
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
                <h3 className="text-center gallery-heading">Purple Dress</h3>
                <div className="featured-item">
                  <Image
                    src={CassandraPurple}
                    className="img-fluid"
                    alt="Cassandra Purple"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/model-viewer/cassandra-dimitrescu/crown/purple-dress">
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
                    <LegacyPreloaderLink href="/model-viewer/cassandra-dimitrescu/crown/red-dress">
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
                <h3 className="text-center gallery-heading">Pink Dress</h3>
                <div className="featured-item">
                  <Image
                    src={CassandraPink}
                    className="img-fluid"
                    alt="Cassandra Pink"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/model-viewer/cassandra-dimitrescu/crown/pink-dress">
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
                <h3 className="text-center gallery-heading">Yellow Dress</h3>
                <div className="featured-item">
                  <Image
                    src={CassandraYellow}
                    className="img-fluid"
                    alt="Cassandra Yellow"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <LegacyPreloaderLink href="/model-viewer/cassandra-dimitrescu/crown/yellow-dress">
                      <Image
                        src={CassandraYellow}
                        className="img-fluid"
                        alt="Cassandra Yellow"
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

export default CassandraDimitrescuModelViewerCrown;
