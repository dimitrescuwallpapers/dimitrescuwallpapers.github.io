import Image from "next/image";
import { JsonLd } from "react-schemaorg";
import PreloaderWrapper from "@/components/preloader/PreloaderWrapper";
import PreloaderLink from "@/components/preloader/PreloaderLink";
import BelaModel from "@/img/gallery/Bela-Dimitrescu/Bela-Model.jpg";
import CassandraModel from "@/img/gallery/Cassandra-Dimitrescu/Cassandra-Model.jpg";
import DanielaModel from "@/img/gallery/Daniela-Dimitrescu/Daniela-Model.jpg";
import DanielaMain from "@/img/gallery/Daniela-Dimitrescu/Daniela-Main.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${DanielaMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Dimitrescu Wallpapers - Model Viewer",
    description:
      "Discover thousands of stunning Bela Dimitrescu Scenepacks SCPs, Cassandra Dimitrescu Scenepacks SCPs, and Daniela Dimitrescu Scenepacks SCPs from Resident Evil Village, now featuring in our Model Viewer. Explore stunning animations that will leave you in awe",
    keywords:
      "Bela Dimitrescu Scenepacks SCPs, Cassandra Dimitrescu Scenepacks SCPs, Daniela Dimitrescu Scenepacks SCPs, Dimitrescu Daughters Scenepacks SCPs, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Scenepacks SCPs, Resident Evil 8 Daughters Images, Dimitrescu Family Scenepacks SCPs, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Scenepacks SCPs, HD Dimitrescu Daughters Scenepacks SCPs, RE8 Daughters Scenepacks SCPs, Bela Dimitrescu Model Viewer, Cassandra Dimitrescu Model Viewer, Daniela Dimitrescu Model Viewer, Dimitrescu Daughters Model Viewer, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Model Viewer, Resident Evil 8 Daughters Images, Dimitrescu Family Model Viewer, Resident Evil Village Daughters, High Quality Dimitrescu Daughters Model Viewer, HD Dimitrescu Daughters Model Viewer, RE8 Daughters Model Viewer",
    openGraph: {
      title: "Dimitrescu Wallpapers - Model Viewer",
      description:
        "Discover thousands of stunning Bela Dimitrescu Scenepacks SCPs, Cassandra Dimitrescu Scenepacks SCPs, and Daniela Dimitrescu Scenepacks SCPs from Resident Evil Village, now featuring in our Model Viewer. Explore stunning animations that will leave you in awe",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/model-viewer",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Dimitrescu Wallpapers - Model Viewer",
      description:
        "Discover thousands of stunning Bela Dimitrescu Scenepacks SCPs, Cassandra Dimitrescu Scenepacks SCPs, and Daniela Dimitrescu Scenepacks SCPs from Resident Evil Village, now featuring in our Model Viewer. Explore stunning animations that will leave you in awe",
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

const ModelViewer = () => {
  const twittercardimg = `https://dimitrescuwallpapers.vercel.app${DanielaMain.src}`;

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Dimitrescu Wallpapers - Model Viewer",
    url: "https://dimitrescuwallpapers.vercel.app/model-viewer",
    description:
      "Discover thousands of stunning Bela Dimitrescu Scenepacks SCPs, Cassandra Dimitrescu Scenepacks SCPs, and Daniela Dimitrescu Scenepacks SCPs from Resident Evil Village. Our unique collection offers mesmerizing SCPs that will transform your edits experience to the next level. Explore and immerse yourself in the extraordinary world of Dimitrescu SCPs.",
    image: twittercardimg,
    author: {
      "@type": "Person",
      name: "DEXBTHO",
    },
    keywords:
      "Bela Dimitrescu Scenepacks SCPs, Cassandra Dimitrescu Scenepacks SCPs, Daniela Dimitrescu Scenepacks SCPs, Dimitrescu Daughters Scenepacks SCPs, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Scenepacks SCPs, Resident Evil 8 Daughters Images, Dimitrescu Family Scenepacks SCPs, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Scenepacks SCPs, HD Dimitrescu Daughters Scenepacks SCPs, RE8 Daughters Scenepacks SCPs, Bela Dimitrescu Model Viewer, Cassandra Dimitrescu Model Viewer, Daniela Dimitrescu Model Viewer, Dimitrescu Daughters Model Viewer, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Model Viewer, Resident Evil 8 Daughters Images, Dimitrescu Family Model Viewer, Resident Evil Village Daughters, High Quality Dimitrescu Daughters Model Viewer, HD Dimitrescu Daughters Model Viewer, RE8 Daughters Model Viewer",
  };

  return (
    <PreloaderWrapper isRouteChange={true} text="Model Viewer">
      <JsonLd item={websiteSchema} />
      <main id="main" data-aos="fade-up" data-aos-delay={150}>
        {/* ======= End Page Header ======= */}
        <div className="page-header d-flex align-items-center">
          <div className="container position-relative">
            <div className="row d-flex justify-content-center">
              <div className="col-lg-6 text-center">
                <h2 className="gallery-heading">Model Viewer</h2>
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
                    src={BelaModel}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Bela Dimitrescu"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <PreloaderLink
                      href="/model-viewer/bela-dimitrescu"
                      preloaderText="Bela Dimitrescu"
                      preloaderText2="Model Viewer"
                    >
                      <Image
                        src={BelaModel}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Bela Dimitrescu"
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
                    src={CassandraModel}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Cassandra Dimitrescu"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <PreloaderLink
                      href="/model-viewer/cassandra-dimitrescu"
                      preloaderText="Cassandra Dimitrescu"
                      preloaderText2="Model Viewer"
                    >
                      <Image
                        src={CassandraModel}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Cassandra Dimitrescu"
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
                    src={DanielaModel}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Daniela Dimitrescu"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <PreloaderLink
                      href="/model-viewer/daniela-dimitrescu"
                      preloaderText="Daniela Dimitrescu"
                      preloaderText2="Model Viewer"
                    >
                      <Image
                        src={DanielaModel}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Daniela Dimitrescu"
                      />
                    </PreloaderLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </PreloaderWrapper>
  );
};

export default ModelViewer;
