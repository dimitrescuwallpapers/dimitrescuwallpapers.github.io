import Link from "next/link";
import Image from "next/image";
import { JsonLd } from "react-schemaorg";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Preloader from "@/components/preloader";
import ScrollToTopButton from "@/components/scroll_to_top";
import CassandraMain from "@/img/gallery/Cassandra-Dimitrescu/Crown/Landscapes/Cassandra-Black.jpg";
import CassandraOriginal from "@/img/gallery/Cassandra-Dimitrescu/Crown/Landscapes/Cassandra-Original.jpg";
import CassandraBlack from "@/img/gallery/Cassandra-Dimitrescu/Crown/Landscapes/Cassandra-Black.jpg";
import CassandraBlue from "@/img/gallery/Cassandra-Dimitrescu/Crown/Landscapes/Cassandra-Blue.jpg";
import CassandraPurple from "@/img/gallery/Cassandra-Dimitrescu/Crown/Landscapes/Cassandra-Purple.jpg";
import CassandraRed from "@/img/gallery/Cassandra-Dimitrescu/Crown/Landscapes/Cassandra-Red.jpg";
import CassandraGreen from "@/img/gallery/Cassandra-Dimitrescu/Crown/Landscapes/Cassandra-Green.jpg";
import CassandraWhite from "@/img/gallery/Cassandra-Dimitrescu/Crown/Landscapes/Cassandra-White.jpg";
import CassandraYellow from "@/img/gallery/Cassandra-Dimitrescu/Crown/Landscapes/Cassandra-Yellow.jpg";
import CassandraPink from "@/img/gallery/Cassandra-Dimitrescu/Crown/Landscapes/Cassandra-Pink.jpg";
import CassandraMix from "@/img/gallery/Cassandra-Dimitrescu/Crown/Landscapes/Cassandra-Mix.jpg";
import CassandraBrideBlack from "@/img/gallery/Cassandra-Dimitrescu/Crown/Landscapes/Cassandra-Bride-Black.jpg";
import CassandraBridePurple from "@/img/gallery/Cassandra-Dimitrescu/Crown/Landscapes/Cassandra-Bride-Purple.jpg";
import CassandraBrideRed from "@/img/gallery/Cassandra-Dimitrescu/Crown/Landscapes/Cassandra-Bride-Red.jpg";
import CassandraBrideWhite from "@/img/gallery/Cassandra-Dimitrescu/Crown/Landscapes/Cassandra-Bride-White.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${CassandraMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Cassandra Dimitrescu - Crown Landscapes",
    description:
      "Thousands of Unique Cassandra Dimitrescu Landscape Wallpapers from Resident Evil Village. Immerse yourself in the extraordinary world of Cassandra Dimitrescu Wallpapers, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
    keywords:
      "Cassandra Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Cassandra Dimitrescu Fan Art, Cassandra Dimitrescu Pictures, Cassandra Dimitrescu New Pictures, Cassandra Dimitrescu Pics, Cassandra Dimitrescu New Pics, Cassandra Dimitrescu New Wallpaper, Cassandra Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
    openGraph: {
      title: "Cassandra Dimitrescu - Crown Landscapes",
      description:
        "Thousands of Unique Cassandra Dimitrescu Landscape Wallpapers from Resident Evil Village. Immerse yourself in the extraordinary world of Cassandra Dimitrescu Wallpapers, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/gallery/cassandra-dimitrescu/landscapes/crown",
      siteName: "Cassandra Dimitrescu - Crown Landscapes",
      type: "website",
    },
    twitter: {
      card: twittercardimg,
      site: "@DimitrescuWallpapers",
      title: "Cassandra Dimitrescu - Crown Landscapes",
      description:
        "Thousands of Unique Cassandra Dimitrescu Landscape Wallpapers from Resident Evil Village. Immerse yourself in the extraordinary world of Cassandra Dimitrescu Wallpapers, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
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
    name: "Cassandra Dimitrescu - Crown Landscapes",
    url: "https://dimitrescuwallpapers.vercel.app/gallery/cassandra-dimitrescu/landscapes/crown",
    description:
      "Thousands of Unique Cassandra Dimitrescu Landscape Wallpapers from Resident Evil Village. Immerse yourself in the extraordinary world of Cassandra Dimitrescu Wallpapers, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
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
                  Crown Landscapes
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
                    <Link href="/gallery/cassandra-dimitrescu/landscapes/crown/original">
                      <Image
                        src={CassandraOriginal}
                        className="img-fluid"
                        alt="Cassandra Original"
                      />
                    </Link>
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
                    <Link href="/gallery/cassandra-dimitrescu/landscapes/crown/black-dress">
                      <Image
                        src={CassandraBlack}
                        className="img-fluid"
                        alt="Cassandra Black"
                      />
                    </Link>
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
                    <Link href="/gallery/cassandra-dimitrescu/landscapes/crown/blue-dress">
                      <Image
                        src={CassandraBlue}
                        className="img-fluid"
                        alt="Cassandra Blue"
                      />
                    </Link>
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
                    <Link href="/gallery/cassandra-dimitrescu/landscapes/crown/green-dress">
                      <Image
                        src={CassandraGreen}
                        className="img-fluid"
                        alt="Cassandra Green"
                      />
                    </Link>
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
                    <Link href="/gallery/cassandra-dimitrescu/landscapes/crown/purple-dress">
                      <Image
                        src={CassandraPurple}
                        className="img-fluid"
                        alt="Cassandra Purple"
                      />
                    </Link>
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
                    <Link href="/gallery/cassandra-dimitrescu/landscapes/crown/pink-dress">
                      <Image
                        src={CassandraPink}
                        className="img-fluid"
                        alt="Cassandra Pink"
                      />
                    </Link>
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
                    <Link href="/gallery/cassandra-dimitrescu/landscapes/crown/red-dress">
                      <Image
                        src={CassandraRed}
                        className="img-fluid"
                        alt="Cassandra Red"
                      />
                    </Link>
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
                    <Link href="/gallery/cassandra-dimitrescu/landscapes/crown/white-dress">
                      <Image
                        src={CassandraWhite}
                        className="img-fluid"
                        alt="Cassandra White"
                      />
                    </Link>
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
                    <Link href="/gallery/cassandra-dimitrescu/landscapes/crown/yellow-dress">
                      <Image
                        src={CassandraYellow}
                        className="img-fluid"
                        alt="Cassandra Yellow"
                      />
                    </Link>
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
                    <Link href="/gallery/cassandra-dimitrescu/landscapes/crown/bride-dress-black">
                      <Image
                        src={CassandraBrideBlack}
                        className="img-fluid"
                        alt="Cassandra Bride Black"
                      />
                    </Link>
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
                    <Link href="/gallery/cassandra-dimitrescu/landscapes/crown/bride-dress-purple">
                      <Image
                        src={CassandraBridePurple}
                        className="img-fluid"
                        alt="Cassandra Bride Purple"
                      />
                    </Link>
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
                    <Link href="/gallery/cassandra-dimitrescu/landscapes/crown/bride-dress-red">
                      <Image
                        src={CassandraBrideRed}
                        className="img-fluid"
                        alt="Cassandra Bride Red"
                      />
                    </Link>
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
                    <Link href="/gallery/cassandra-dimitrescu/landscapes/crown/bride-dress-white">
                      <Image
                        src={CassandraBrideWhite}
                        className="img-fluid"
                        alt="Cassandra Bride White"
                      />
                    </Link>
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
                    <Link href="/gallery/cassandra-dimitrescu/landscapes/crown/mix">
                      <Image
                        src={CassandraMix}
                        className="img-fluid"
                        alt="Cassandra Mix"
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

export default CassandraDimitrescuLandscapes;
