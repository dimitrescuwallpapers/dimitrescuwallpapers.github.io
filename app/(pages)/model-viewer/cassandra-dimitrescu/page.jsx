import Link from "next/link";
import Image from "next/image";
import { JsonLd } from "react-schemaorg";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Preloader from "@/components/preloader";
import ScrollToTopButton from "@/components/scroll_to_top";
import CassandraMain from "@/img/gallery/Cassandra-Dimitrescu/Cassandra-Main.jpg";
import CassandraHoody from "@/img/gallery/Cassandra-Dimitrescu/Category/Hoody.jpg";
import CassandraCrown from "@/img/gallery/Cassandra-Dimitrescu/Category/Crown.jpg";
import CassandraLongHairs from "@/img/gallery/Cassandra-Dimitrescu/Category/Long-Hairs.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${CassandraMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Cassandra Dimitrescu - Wallpapers Categories",
    description:
      "Thousands of Unique Cassandra Dimitrescu Wallpapers from Resident Evil Village. Immerse yourself in the extraordinary world of Cassandra Dimitrescu Wallpapers, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
    keywords:
      "Cassandra Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Cassandra Dimitrescu Fan Art, Cassandra Dimitrescu Pictures, Cassandra Dimitrescu New Pictures, Cassandra Dimitrescu Pics, Cassandra Dimitrescu New Pics, Cassandra Dimitrescu New Wallpaper, Cassandra Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
    openGraph: {
      title: "Cassandra Dimitrescu - Wallpapers Categories",
      description:
        "Thousands of Unique Cassandra Dimitrescu Wallpapers from Resident Evil Village. Immerse yourself in the extraordinary world of Cassandra Dimitrescu Wallpapers, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/gallery/cassandra-dimitrescu/model-viewer",
      siteName: "Cassandra Dimitrescu - Wallpapers Categories",
      type: "website",
    },
    twitter: {
      card: twittercardimg,
      site: "@DimitrescuWallpapers",
      title: "Cassandra Dimitrescu - Wallpapers Categories",
      description:
        "Thousands of Unique Cassandra Dimitrescu Wallpapers from Resident Evil Village. Immerse yourself in the extraordinary world of Cassandra Dimitrescu Wallpapers, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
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
    name: "Cassandra Dimitrescu - Wallpapers Categories",
    url: "https://dimitrescuwallpapers.vercel.app/gallery/cassandra-dimitrescu/model-viewer",
    description:
      "Thousands of Unique Cassandra Dimitrescu Wallpapers from Resident Evil Village. Immerse yourself in the extraordinary world of Cassandra Dimitrescu Wallpapers, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
    image: twittercardimg,
    author: {
      "@type": "Person",
      name: "DEXBTHO",
    },
    keywords:
      "Cassandra Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Cassandra Dimitrescu Fan Art, Cassandra Dimitrescu Pictures, Cassandra Dimitrescu New Pictures, Cassandra Dimitrescu Pics, Cassandra Dimitrescu New Pics, Cassandra Dimitrescu New Wallpaper, Cassandra Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
  };

  return (
    <>
      <JsonLd item={websiteSchema} />
      <Header />
      <main id="main" data-aos="fade-up" data-aos-delay={150}>
        {/* ======= End Page Header ======= */}
        <div className="page-header d-flex align-items-center">
          <div className="container position-relative">
            <div className="row d-flex justify-content-center">
              <div className="col-lg-6 text-center">
                <h1 className="gallery-headings">
                  Cassandra Dimitrescu <br />
                  Categories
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
                <h3 className="text-center gallery-heading">Hoody</h3>
                <div className="featured-item">
                  <Image
                    src={CassandraHoody}
                    className="img-fluid"
                    alt="Cassandra Portrait"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/model-viewer/cassandra-dimitrescu/hoody">
                      <Image
                        src={CassandraHoody}
                        className="img-fluid"
                        alt="Cassandra Portrait"
                      />
                    </Link>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Crown</h3>
                <div className="featured-item">
                  <Image
                    src={CassandraCrown}
                    className="img-fluid"
                    alt="Cassandra Landscape"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/model-viewer/cassandra-dimitrescu/crown">
                      <Image
                        src={CassandraCrown}
                        className="img-fluid"
                        alt="Cassandra Landscape"
                      />
                    </Link>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Long Hairs</h3>
                <div className="featured-item">
                  <Image
                    src={CassandraLongHairs}
                    className="img-fluid"
                    alt="Cassandra Edited"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/model-viewer/cassandra-dimitrescu/long-hairs">
                      <Image
                        src={CassandraLongHairs}
                        className="img-fluid"
                        alt="Cassandra Edited"
                      />
                    </Link>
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
      <Footer />
      <ScrollToTopButton />
      <Preloader />
    </>
  );
};

export default CassandraDimitrescu;
