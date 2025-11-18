import PreloaderWrapper from "@/components/preloader/PreloaderWrapper";
import { JsonLd } from "react-schemaorg";
import Aboutimg from "@/img/about-img.webp";
import DanielaMain from "@/img/gallery/Daniela-Dimitrescu/Daniela-Main.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${DanielaMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Dimitrescu Wallpapers - About",
    description:
      "Discover Thousands of Stunning Dimitrescu Wallpapers from Resident Evil Village. Featuring Bela Dimitrescu Wallpapers, Cassandra Dimitrescu Wallpapers, and Daniela Dimitrescu Wallpapers, our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    keywords:
      "Bela Dimitrescu Wallpapers, Cassandra Dimitrescu Wallpapers, Daniela Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
    openGraph: {
      title: "Dimitrescu Wallpapers - About",
      description:
        "Discover Thousands of Stunning Dimitrescu Wallpapers from Resident Evil Village. Featuring Bela Dimitrescu Wallpapers, Cassandra Dimitrescu Wallpapers, and Daniela Dimitrescu Wallpapers, our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/about",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Dimitrescu Wallpapers - About",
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

const AboutPage = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Dimitrescu Wallpapers - About",
    url: "https://dimitrescuwallpapers.vercel.app/about",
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
    <PreloaderWrapper isRouteChange={true} text="About">
      <JsonLd item={websiteSchema} />
      <main id="main">
        {/* ======= About Section ======= */}
        <section id="about" className="about">
          <div id="about" className="container">
            <div className="row gy-4 justify-content-center">
              <div id="about-img" className="col-lg-4">
                <img
                  src={Aboutimg.src}
                  className="w-100"
                  loading="lazy"
                  alt="About Dimitrescu Wallpapers"
                />
              </div>
              <div className="col-lg-5 content">
                <h2>DEXBTHO</h2>
                <li>
                  <i className="pt-3 bi bi-chevron-right" />{" "}
                  <strong>About</strong>
                </li>
                <p className="py-1">
                  Just a Gamer And Software Developer Who Got Extremely
                  Attracted To Dimitrescu Daughters, Especially Daniela
                  Dimitrescu 💓
                </p>
                <li>
                  <i className="pt-3 bi bi-chevron-right" />{" "}
                  <strong>Site Motivation</strong>
                </li>
                <p className="py-2">
                  I Created This Website In Love of Daniela Dimitrescu 🖤✨
                </p>
                <li>
                  <i className="pt-3 bi bi-chevron-right" />{" "}
                  <strong>Description</strong>
                </li>
                <p className="py-2">
                  This Site Will Show Beautiful High Quality Dimitrescu
                  Daughters Wallpapers In Both Types of Orientation Portrait And
                  Landscape.
                </p>
                <li>
                  <i className="pt-3 bi bi-chevron-right" />{" "}
                  <strong>Contact</strong>
                </li>
                <p className="py-2">dexbtho@proton.me</p>
              </div>
            </div>
          </div>
        </section>
        {/* End About Section */}
      </main>
      {/* End #main */}
    </PreloaderWrapper>
  );
};

export default AboutPage;
