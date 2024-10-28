import Link from "next/link";
import Image from "next/image";
import { JsonLd } from "react-schemaorg";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Preloader from "@/components/preloader";
import ScrollToTopButton from "@/components/scroll_to_top";
import BelaMain from "@/img/gallery/Bela-Dimitrescu/Bela-Main.jpg";
import BelaPortrait from "@/img/gallery/Bela-Dimitrescu/Gallery/Bela-Portrait.jpg";
import BelaLandscape from "@/img/gallery/Bela-Dimitrescu/Gallery/Bela-Landscape.jpg";
import BelaEdited from "@/img/gallery/Bela-Dimitrescu/Gallery/Bela-Edited.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${BelaMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Bela Dimitrescu - Wallpapers",
    description:
      "Thousands of Unique Bela Dimitrescu Wallpapers from Resident Evil Village. Immerse yourself in the extraordinary world of Bela Dimitrescu Wallpapers, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
    keywords:
      "Bela Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Bela Dimitrescu Fan Art, Bela Dimitrescu Pictures, Bela Dimitrescu New Pictures, Bela Dimitrescu Pics, Bela Dimitrescu New Pics, Bela Dimitrescu New Wallpaper, Bela Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
    openGraph: {
      title: "Bela Dimitrescu - Wallpapers",
      description:
        "Thousands of Unique Bela Dimitrescu Wallpapers from Resident Evil Village. Immerse yourself in the extraordinary world of Bela Dimitrescu Wallpapers, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/gallery/bela-dimitrescu",
      siteName: "Bela Dimitrescu - Wallpapers",
      type: "website",
    },
    twitter: {
      card: twittercardimg,
      site: "@DimitrescuWallpapers",
      title: "Bela Dimitrescu - Wallpapers",
      description:
        "Thousands of Unique Bela Dimitrescu Wallpapers from Resident Evil Village. Immerse yourself in the extraordinary world of Bela Dimitrescu Wallpapers, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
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

const BelaDimitrescu = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Bela Dimitrescu - Wallpapers",
    url: "https://dimitrescuwallpapers.vercel.app/gallery/bela-dimitrescu",
    description:
      "Thousands of Unique Bela Dimitrescu Wallpapers from Resident Evil Village. Immerse yourself in the extraordinary world of Bela Dimitrescu Wallpapers, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
    image: twittercardimg,
    author: {
      "@type": "Person",
      name: "DEXBTHO",
    },
    keywords:
      "Bela Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Bela Dimitrescu Fan Art, Bela Dimitrescu Pictures, Bela Dimitrescu New Pictures, Bela Dimitrescu Pics, Bela Dimitrescu New Pics, Bela Dimitrescu New Wallpaper, Bela Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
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
                <h1 className="gallery-headings">Bela Dimitrescu</h1>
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
                    src={BelaPortrait}
                    className="img-fluid"
                    alt="Bela Portrait"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/gallery/bela-dimitrescu/portraits">
                      <Image
                        src={BelaPortrait}
                        className="img-fluid"
                        alt="Bela Portrait"
                      />
                    </Link>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Landscapes</h3>
                <div className="featured-item">
                  <Image
                    src={BelaLandscape}
                    className="img-fluid"
                    alt="Bela Landscape"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/gallery/bela-dimitrescu/landscapes">
                      <Image
                        src={BelaLandscape}
                        className="img-fluid"
                        alt="Bela Landscape"
                      />
                    </Link>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Edited</h3>
                <div className="featured-item">
                  <Image
                    src={BelaEdited}
                    className="img-fluid"
                    alt="Bela Edited"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/gallery/bela-dimitrescu/edited">
                      <Image
                        src={BelaEdited}
                        className="img-fluid"
                        alt="Bela Edited"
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

export default BelaDimitrescu;
