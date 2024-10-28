import Header from "@/components/header";
import Footer from "@/components/footer";
import Preloader from "@/components/preloader";
import ScrollToTopButton from "@/components/scroll_to_top";
import { JsonLd } from "react-schemaorg";
import Aboutimg from "@/img/about-img.webp";
import DanielaMain from "@/img/gallery/Daniela-Dimitrescu/Daniela-Main.jpg";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${DanielaMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Dimitrescu Wallpapers - About",
    description:
      "Thousands of Unique Dimitrescu Wallpapers featuring Bela Dimitrescu Wallpapers, Cassandra Dimitrescu Wallpapers, and Daniela Dimitrescu Wallpapers from Resident Evil Village. Immerse yourself in the extraordinary world of Dimitrescu Wallpapers, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
    keywords:
      "Bela Dimitrescu Wallpapers, Cassandra Dimitrescu Wallpapers, Daniela Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
    openGraph: {
      title: "Dimitrescu Wallpapers - About",
      description:
        "Thousands of Unique Dimitrescu Wallpapers featuring Bela Dimitrescu Wallpapers, Cassandra Dimitrescu Wallpapers, and Daniela Dimitrescu Wallpapers from Resident Evil Village. Immerse yourself in the extraordinary world of Dimitrescu Wallpapers, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/about",
      siteName: "Dimitrescu Wallpapers - About",
      type: "website",
    },
    twitter: {
      card: twittercardimg,
      site: "@DimitrescuWallpapers",
      title: "Dimitrescu Wallpapers - About",
      description:
        "Thousands of Unique Dimitrescu Wallpapers featuring Bela Dimitrescu Wallpapers, Cassandra Dimitrescu Wallpapers, and Daniela Dimitrescu Wallpapers from Resident Evil Village. Immerse yourself in the extraordinary world of Dimitrescu Wallpapers, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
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
      "Thousands of Unique Dimitrescu Wallpapers featuring Bela Dimitrescu Wallpapers, Cassandra Dimitrescu Wallpapers, and Daniela Dimitrescu Wallpapers from Resident Evil Village. Immerse yourself in the extraordinary world of Dimitrescu Wallpapers, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
    image: twittercardimg,
    author: {
      "@type": "Person",
      name: "DEXBTHO",
    },
    keywords:
      "Bela Dimitrescu Wallpapers, Cassandra Dimitrescu Wallpapers, Daniela Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
  };

  return (
    <>
      <JsonLd item={websiteSchema} />
      <Header />
      <main id="main" data-aos="fade-up" data-aos-delay={150}>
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
                  Just a Gamer And Web Developer Who Extremely Got Attracted To
                  Dimitrescu Daughters Specially Daniela Dimitrescu ♥️
                </p>
                <li>
                  <i className="pt-3 bi bi-chevron-right" />{" "}
                  <strong>Site Motivation</strong>
                </li>
                <p className="py-2">
                  I Created This Website In Love of Daniela Dimitrescu ♥️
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
                <p className="py-2">danieladimitrescu1@proton.me</p>
              </div>
            </div>
          </div>
        </section>
        {/* End About Section */}
      </main>
      {/* End #main */}
      <Footer />
      <ScrollToTopButton />
      <Preloader />
    </>
  );
};

export default AboutPage;
