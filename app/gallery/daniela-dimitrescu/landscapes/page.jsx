import Image from "next/image";
import { JsonLd } from "react-schemaorg";
import PreloaderWrapper from "@/components/preloader/PreloaderWrapper";
import PreloaderLink from "@/components/preloader/PreloaderLink";
import DanielaMain from "@/img/gallery/Daniela-Dimitrescu/Daniela-Main.jpg";
import DanielaHoody from "@/img/gallery/Daniela-Dimitrescu/Category/Hoody.jpg";
import DanielaCrown from "@/img/gallery/Daniela-Dimitrescu/Category/Crown.jpg";
import DanielaLongHairs from "@/img/gallery/Daniela-Dimitrescu/Category/Long-Hairs.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${DanielaMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Daniela Dimitrescu - Wallpapers Categories",
    description:
      "Discover Thousands of Stunning Daniela Dimitrescu Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    keywords:
      "Daniela Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Daniela Dimitrescu Fan Art, Daniela Dimitrescu Pictures, Daniela Dimitrescu New Pictures, Daniela Dimitrescu Pics, Daniela Dimitrescu New Pics, Daniela Dimitrescu New Wallpaper, Daniela Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
    openGraph: {
      title: "Daniela Dimitrescu - Wallpapers Categories",
      description:
        "Discover Thousands of Stunning Daniela Dimitrescu Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/gallery/daniela-dimitrescu/landscapes",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Daniela Dimitrescu - Wallpapers Categories",
      description:
        "Discover Thousands of Stunning Daniela Dimitrescu Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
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

const DanielaDimitrescu = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Daniela Dimitrescu - Wallpapers Categories",
    url: "https://dimitrescuwallpapers.vercel.app/gallery/daniela-dimitrescu/landscapes",
    description:
      "Discover Thousands of Stunning Daniela Dimitrescu Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    image: twittercardimg,
    author: {
      "@type": "Person",
      name: "DEXBTHO",
    },
    keywords:
      "Daniela Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Daniela Dimitrescu Fan Art, Daniela Dimitrescu Pictures, Daniela Dimitrescu New Pictures, Daniela Dimitrescu Pics, Daniela Dimitrescu New Pics, Daniela Dimitrescu New Wallpaper, Daniela Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
  };

  return (
    <PreloaderWrapper
      isRouteChange={true}
      text="Daniela Dimitrescu"
      text2="Landscapes"
    >
      <JsonLd item={websiteSchema} />
      <main id="main" data-aos="fade-up" data-aos-delay={150}>
        {/* ======= End Page Header ======= */}
        <div className="page-header d-flex align-items-center">
          <div className="container position-relative">
            <div className="row d-flex justify-content-center">
              <div className="col-lg-6 text-center">
                <h1 className="gallery-headings">
                  Daniela Dimitrescu <br />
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
                    src={DanielaHoody}
                    className="img-fluid"
                    alt="Daniela Landscape"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <PreloaderLink
                      href="/gallery/daniela-dimitrescu/landscapes/hoody"
                      preloaderText="Daniela Dimitrescu"
                      preloaderText2="Hoody"
                      preloaderText3="Landscapes"
                    >
                      <Image
                        src={DanielaHoody}
                        className="img-fluid"
                        alt="Daniela Landscape"
                      />
                    </PreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Crown</h3>
                <div className="featured-item">
                  <Image
                    src={DanielaCrown}
                    className="img-fluid"
                    alt="Daniela Landscape"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <PreloaderLink
                      href="/gallery/daniela-dimitrescu/landscapes/crown"
                      preloaderText="Daniela Dimitrescu"
                      preloaderText2="Crown"
                      preloaderText3="Landscapes"
                    >
                      <Image
                        src={DanielaCrown}
                        className="img-fluid"
                        alt="Daniela Landscape"
                      />
                    </PreloaderLink>
                  </div>
                </div>
              </div>
              {/* End Gallery Item */}
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-heading">Long Hairs</h3>
                <div className="featured-item">
                  <Image
                    src={DanielaLongHairs}
                    className="img-fluid"
                    alt="Daniela Edited"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <PreloaderLink
                      href="/gallery/daniela-dimitrescu/landscapes/long-hairs"
                      preloaderText="Daniela Dimitrescu"
                      preloaderText2="Long Hairs"
                      preloaderText3="Landscapes"
                    >
                      <Image
                        src={DanielaLongHairs}
                        className="img-fluid"
                        alt="Daniela Edited"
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

export default DanielaDimitrescu;
