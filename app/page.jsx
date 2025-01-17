import Link from "next/link";
import Image from "next/image";
import { JsonLd } from "react-schemaorg";
import Footer from "@/components/footer";
import Preloader from "@/components/preloader";
import ScrollToTopButton from "@/components/scroll_to_top";
import HomeNavbar from "@/components/home_navbar";
import Carousel from "@/components/carousel";
import Videos from "@/components/videos";
import DanielaMain from "@/img/gallery/Daniela-Dimitrescu/Daniela-Main.jpg";
import Bela1 from "@/img/gallery/Bela-Dimitrescu/Featured/Bela-1.jpg";
import Bela2 from "@/img/gallery/Bela-Dimitrescu/Featured/Bela-2.jpg";
import Bela3 from "@/img/gallery/Bela-Dimitrescu/Featured/Bela-3.jpg";
import Bela4 from "@/img/gallery/Bela-Dimitrescu/Featured/Bela-4.jpg";
import Bela5 from "@/img/gallery/Bela-Dimitrescu/Featured/Bela-5.jpg";
import Cassandra1 from "@/img/gallery/Cassandra-Dimitrescu/Featured/Cassandra-1.jpg";
import Cassandra2 from "@/img/gallery/Cassandra-Dimitrescu/Featured/Cassandra-2.jpg";
import Cassandra3 from "@/img/gallery/Cassandra-Dimitrescu/Featured/Cassandra-3.jpg";
import Cassandra4 from "@/img/gallery/Cassandra-Dimitrescu/Featured/Cassandra-4.jpg";
import Cassandra5 from "@/img/gallery/Cassandra-Dimitrescu/Featured/Cassandra-5.jpg";
import Daniela1 from "@/img/gallery/Daniela-Dimitrescu/Featured/Daniela-1.jpg";
import Daniela2 from "@/img/gallery/Daniela-Dimitrescu/Featured/Daniela-2.jpg";
import Daniela3 from "@/img/gallery/Daniela-Dimitrescu/Featured/Daniela-3.jpg";
import Daniela4 from "@/img/gallery/Daniela-Dimitrescu/Featured/Daniela-4.jpg";
import Daniela5 from "@/img/gallery/Daniela-Dimitrescu/Featured/Daniela-5.jpg";
import Castledimitrescuimg from "@/img/Castle-Dimitrescu/Featured.jpg";
import BelaAI from "@/img/ai-characters/Bela-Dimitrescu.webp";
import CassandraAI from "@/img/ai-characters/Cassandra-Dimitrescu.webp";
import DanielaAI from "@/img/ai-characters/Daniela-Dimitrescu.webp";
import HauntingLove from "@/img/stories/haunting-love.webp";
import ChosenLove from "@/img/stories/chosen-love.webp";
import ForbiddenBlood from "@/img/stories/forbidden-blood.webp";
import NetherLove from "@/img/stories/nether-love.webp";
import SilentThirst from "@/img/stories/silent-thirst.webp";
import SecretRomance from "@/img/stories/secret-romance.webp";
import EmpressDaughters from "@/img/mods/empress-daughters.webp";
import ElegantDaughters from "@/img/mods/elegant-daughters.webp";
import DemonicDaughters from "@/img/mods/demonic-daughters.webp";
import ScytheForDaughters from "@/img/mods/scythe-for-daughters.webp";
import GhostlyDaughters from "@/img/mods/ghostly-daughters.webp";
import LongHairsForDaughters from "@/img/mods/long-hairs-for-daughters.webp";
import EnchantedDaughters from "@/img/mods/enchanted-daughters.webp";
import BelaDimitrescuOverCassandraAndDaniela from "@/img/mods/bela-dimitrescu-over-cassandra-and-daniela.webp";
import CassandraDimitrescuOverBelaAndDaniela from "@/img/mods/cassandra-dimitrescu-over-bela-and-daniela.webp";
import DanielaDimitrescuOverBelaAndCassandra from "@/img/mods/daniela-dimitrescu-over-bela-and-cassandra.webp";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${DanielaMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Dimitrescu Wallpapers",
    description:
      "Discover Thousands of Stunning Dimitrescu Wallpapers from Resident Evil Village. Featuring Bela Dimitrescu Wallpapers, Cassandra Dimitrescu Wallpapers, and Daniela Dimitrescu Wallpapers, our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    keywords:
      "Bela Dimitrescu Wallpapers, Cassandra Dimitrescu Wallpapers, Daniela Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
    openGraph: {
      title: "Dimitrescu Wallpapers",
      description:
        "Discover Thousands of Stunning Dimitrescu Wallpapers from Resident Evil Village. Featuring Bela Dimitrescu Wallpapers, Cassandra Dimitrescu Wallpapers, and Daniela Dimitrescu Wallpapers, our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    alternates: {
      canonical: "https://dimitrescuwallpapers.vercel.app",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Dimitrescu Wallpapers",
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

const HomePage = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Dimitrescu Wallpapers",
    url: "https://dimitrescuwallpapers.vercel.app",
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
    <>
      <JsonLd item={websiteSchema} />
      <HomeNavbar />
      <Carousel />
      <main id="main" data-aos="fade-up">
        {/* Featured Section */}
        <section id="featured" className="featured">
          <div className="container-fluid">
            <h2 className="featured-heading text-center mb-5 mt-5">
              Featured Photos
            </h2>
            <div className="row gy-4 justify-content-center">
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-headings bela-featured-heading">
                  Bela Dimitrescu
                </h3>
                <div className="featured-item">
                  <Image
                    src={Bela1}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Bela Dimitrescu"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/gallery/bela-dimitrescu/portraits/hoody/black-dress">
                      <Image
                        src={Bela1}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Bela Dimitrescu"
                      />
                    </Link>
                  </div>
                </div>
                <div className="featured-item mt-3">
                  <Image
                    src={Bela2}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Bela Dimitrescu"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/gallery/bela-dimitrescu/portraits/long-hairs/black-dress-blonde">
                      <Image
                        src={Bela2}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Bela Dimitrescu"
                      />
                    </Link>
                  </div>
                </div>
                <div className="featured-item mt-3">
                  <Image
                    src={Bela3}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Bela Dimitrescu"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/gallery/bela-dimitrescu/portraits/long-hairs/white-dress-blonde">
                      <Image
                        src={Bela3}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Bela Dimitrescu"
                      />
                    </Link>
                  </div>
                </div>
                <div className="featured-item mt-3">
                  <Image
                    src={Bela4}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Bela Dimitrescu"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/gallery/bela-dimitrescu/edited/white-dress">
                      <Image
                        src={Bela4}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Bela Dimitrescu"
                      />
                    </Link>
                  </div>
                </div>
                <div className="featured-item mt-3">
                  <Image
                    src={Bela5}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Bela Dimitrescu"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/gallery/bela-dimitrescu/portraits/hoody/mix">
                      <Image
                        src={Bela5}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Bela Dimitrescu"
                      />
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-headings">
                  Cassandra Dimitrescu
                </h3>
                <div className="featured-item">
                  <Image
                    src={Cassandra1}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Cassandra Dimitrescu"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/gallery/cassandra-dimitrescu/portraits/hoody/black-dress">
                      <Image
                        src={Cassandra1}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Cassandra Dimitrescu"
                      />
                    </Link>
                  </div>
                </div>
                <div className="featured-item mt-3">
                  <Image
                    src={Cassandra2}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Cassandra Dimitrescu"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/gallery/cassandra-dimitrescu/portraits/long-hairs/black-dress-brunette">
                      <Image
                        src={Cassandra2}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Cassandra Dimitrescu"
                      />
                    </Link>
                  </div>
                </div>
                <div className="featured-item mt-3">
                  <Image
                    src={Cassandra3}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Cassandra Dimitrescu"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/gallery/cassandra-dimitrescu/portraits/long-hairs/white-dress-brunette">
                      <Image
                        src={Cassandra3}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Cassandra Dimitrescu"
                      />
                    </Link>
                  </div>
                </div>
                <div className="featured-item mt-3">
                  <Image
                    src={Cassandra4}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Cassandra Dimitrescu"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/gallery/cassandra-dimitrescu/edited/white-dress">
                      <Image
                        src={Cassandra4}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Cassandra Dimitrescu"
                      />
                    </Link>
                  </div>
                </div>
                <div className="featured-item mt-3">
                  <Image
                    src={Cassandra5}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Cassandra Dimitrescu"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/gallery/cassandra-dimitrescu/portraits/hoody/mix">
                      <Image
                        src={Cassandra5}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Cassandra Dimitrescu"
                      />
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-xl-3 col-lg-4 col-md-6 col-6">
                <h3 className="text-center gallery-headings">
                  Daniela Dimitrescu
                </h3>
                <div className="featured-item">
                  <Image
                    src={Daniela1}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Daniela Dimitrescu"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/gallery/daniela-dimitrescu/portraits/hoody/black-dress">
                      <Image
                        src={Daniela1}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Daniela Dimitrescu"
                      />
                    </Link>
                  </div>
                </div>
                <div className="featured-item mt-3">
                  <Image
                    src={Daniela2}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Daniela Dimitrescu"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/gallery/daniela-dimitrescu/portraits/long-hairs/black-dress-red">
                      <Image
                        src={Daniela2}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Daniela Dimitrescu"
                      />
                    </Link>
                  </div>
                </div>
                <div className="featured-item mt-3">
                  <Image
                    src={Daniela3}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Daniela Dimitrescu"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/gallery/daniela-dimitrescu/portraits/long-hairs/white-dress-red">
                      <Image
                        src={Daniela3}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Daniela Dimitrescu"
                      />
                    </Link>
                  </div>
                </div>
                <div className="featured-item mt-3">
                  <Image
                    src={Daniela4}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Daniela Dimitrescu"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/gallery/daniela-dimitrescu/edited/white-dress">
                      <Image
                        src={Daniela4}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Daniela Dimitrescu"
                      />
                    </Link>
                  </div>
                </div>
                <div className="featured-item mt-3">
                  <Image
                    src={Daniela5}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Daniela Dimitrescu"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <Link href="/gallery/daniela-dimitrescu/portraits/hoody/mix">
                      <Image
                        src={Daniela5}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Daniela Dimitrescu"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* End Featured Section */}
        <div className="see-more mt-4 text-center">
          <Link href="/gallery" className="btn-see-more mx-auto">
            Explore our photo gallery
          </Link>
        </div>
        {/* Castle Dimitrescu Section */}
        <section id="featured" data-aos="zoom-in-up" className="featured">
          <div className="container-fluid">
            <h2 className="text-center featured-heading mb-5 mt-5">
              Castle Dimitrescu
            </h2>
            <div className="justify-content-center gy-4 row">
              <div className="col-xl-9">
                <div className="featured-item">
                  <Image
                    alt=""
                    src={Castledimitrescuimg}
                    className="w-100 h-100 img-fluid"
                    loading="lazy"
                  />
                  <div className="align-items-center d-flex justify-content-center featured-links">
                    <Link href="/castle-dimitrescu">
                      <Image
                        alt=""
                        src={Castledimitrescuimg}
                        className="w-100 h-100 img-fluid"
                        loading="lazy"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* End Castle Dimitrescu Section */}
        {/* Ai Characters Section */}
        <section className="featured" data-aos="zoom-in-up" id="ai-characters">
          <div className="container-fluid">
            <h2 className="text-center featured-heading mb-5 mt-5">
              AI Characters
            </h2>
            <div className="justify-content-center gy-4 row">
              <div className="col-md-6 col-lg-4 col-6 col-xl-custom-5">
                <h3 className="text-center gallery-headings">
                  Bela Dimitrescu
                </h3>
                <div className="featured-item bela-ai">
                  <Image
                    alt="Bela Dimitrescu"
                    src={BelaAI}
                    className="w-100 h-100 img-fluid"
                    loading="lazy"
                  />
                  <div className="align-items-center d-flex justify-content-center featured-links">
                    <a
                      href="https://character.ai/chat/IU5Cjbh1EBJclR_rDCNowDvI3oIbaGo74OQri986SGg"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        alt="Bela Dimitrescu"
                        src={BelaAI}
                        className="w-100 h-100 img-fluid"
                        loading="lazy"
                      />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-lg-4 col-6 col-xl-custom-5">
                <h3 className="text-center gallery-headings">
                  Cassandra Dimitrescu
                </h3>
                <div className="featured-item">
                  <Image
                    alt="Cassandra Dimitrescu"
                    src={CassandraAI}
                    className="w-100 h-100 img-fluid"
                    loading="lazy"
                  />
                  <div className="align-items-center d-flex justify-content-center featured-links">
                    <a
                      href="https://character.ai/chat/4K9T99wNTybV4msF2OIaEhnQSRugry-MgEeIXAR9oUg"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        alt="Cassandra Dimitrescu"
                        src={CassandraAI}
                        className="w-100 h-100 img-fluid"
                        loading="lazy"
                      />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-lg-4 col-6 col-xl-custom-5">
                <h3 className="text-center gallery-headings">
                  Daniela Dimitrescu
                </h3>
                <div className="featured-item">
                  <Image
                    alt="Daniela Dimitrescu"
                    src={DanielaAI}
                    className="w-100 h-100 img-fluid"
                    loading="lazy"
                  />
                  <div className="align-items-center d-flex justify-content-center featured-links">
                    <a
                      href="https://character.ai/chat/x1H1Cckco1_bkthC8xd7dVvF7HSURkeguYp-wrv_Ajg"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        alt="Daniela Dimitrescu"
                        src={DanielaAI}
                        className="w-100 h-100 img-fluid"
                        loading="lazy"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* End Ai Characters Section */}
        {/* Stories Section */}
        <section className="featured" data-aos="zoom-in-up" id="stories">
          <div className="container-fluid">
            <h2 className="text-center featured-heading mb-5 mt-5">Stories</h2>
            <div className="justify-content-center gy-4 row">
              <div className="col-md-6 col-lg-4 col-6 col-xl-custom-5">
                <h3 className="text-center gallery-headings">
                  A Haunting Love
                  <br />
                  Daniela Dimitrescu x Male Reader
                </h3>
                <div className="featured-item">
                  <Image
                    alt="A Haunting Love"
                    src={HauntingLove}
                    className="w-100 h-100 img-fluid"
                    loading="lazy"
                  />
                  <div className="align-items-center d-flex justify-content-center featured-links">
                    <a
                      href="https://www.wattpad.com/story/350865251-a-haunting-love-daniela-dimitrescu-x-male-reader"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        alt="A Haunting Love"
                        src={HauntingLove}
                        className="w-100 h-100 img-fluid"
                        loading="lazy"
                      />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-lg-4 col-6 col-xl-custom-5">
                <h3 className="text-center gallery-headings">
                  Chosen Love
                  <br />
                  Daniela Dimitrescu x Male Reader
                </h3>
                <div className="featured-item chosen-love">
                  <Image
                    alt="Chosen Love"
                    src={ChosenLove}
                    className="w-100 h-100 img-fluid"
                    loading="lazy"
                  />
                  <div className="align-items-center d-flex justify-content-center featured-links">
                    <a
                      href="https://www.wattpad.com/story/356304145-chosen-love-daniela-x-male-reader"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        alt="Chosen Love"
                        src={ChosenLove}
                        className="w-100 h-100 img-fluid"
                        loading="lazy"
                      />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-lg-4 col-6 col-xl-custom-5">
                <h3 className="text-center gallery-headings">
                  Forbidden Blood
                  <br />
                  Daniela Dimitrescu x Male Reader
                </h3>
                <div className="featured-item forbidden-blood">
                  <Image
                    alt="Forbidden Blood"
                    src={ForbiddenBlood}
                    className="w-100 h-100 img-fluid"
                    loading="lazy"
                  />
                  <div className="align-items-center d-flex justify-content-center featured-links">
                    <a
                      href="https://www.wattpad.com/story/348173542-forbidden-blood-daniela-x-male-reader"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        alt="Forbidden Blood"
                        src={ForbiddenBlood}
                        className="w-100 h-100 img-fluid"
                        loading="lazy"
                      />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-lg-4 col-6 col-xl-custom-5">
                <h3 className="text-center gallery-headings">
                  Nether Love
                  <br />
                  Cassandra Dimitrescu x Male Reader
                </h3>
                <div className="featured-item nether-love">
                  <Image
                    alt="Nether Love"
                    src={NetherLove}
                    className="w-100 h-100 img-fluid"
                    loading="lazy"
                  />
                  <div className="align-items-center d-flex justify-content-center featured-links">
                    <a
                      href="https://www.wattpad.com/story/359609925-nether-love-cassandra-x-male-reader"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        alt="Nether Love"
                        src={NetherLove}
                        className="w-100 h-100 img-fluid"
                        loading="lazy"
                      />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-lg-4 col-6 col-xl-custom-5">
                <h3 className="text-center gallery-headings">
                  Silent Thirst
                  <br />
                  Bela Dimitrescu x Male Reader
                </h3>
                <div className="featured-item silent-thirst">
                  <Image
                    alt="Silent Thirst"
                    src={SilentThirst}
                    className="w-100 h-100 img-fluid"
                    loading="lazy"
                  />
                  <div className="align-items-center d-flex justify-content-center featured-links">
                    <a
                      href="https://www.wattpad.com/story/356192964-silent-thirst-bela-x-male-reader"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        alt="Silent Thirst"
                        src={SilentThirst}
                        className="w-100 h-100 img-fluid"
                        loading="lazy"
                      />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-lg-4 col-6 col-xl-custom-5">
                <h3 className="text-center gallery-headings">
                  Secret Romance
                  <br />
                  Cassandra Dimitrescu x Male Reader
                </h3>
                <div className="featured-item">
                  <Image
                    alt="Secret Romance"
                    src={SecretRomance}
                    className="w-100 h-100 img-fluid"
                    loading="lazy"
                  />
                  <div className="align-items-center d-flex justify-content-center featured-links">
                    <a
                      href="https://www.wattpad.com/story/341080979-secret-romance-male-oc-x-cassandra-dimitrescu"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        alt="Secret Romance"
                        src={SecretRomance}
                        className="w-100 h-100 img-fluid"
                        loading="lazy"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* End Stories Section */}
        {/* Mods Section */}
        <section
          id="mods"
          data-aos="zoom-in-up"
          data-aos-delay={500}
          className="featured"
        >
          <div className="container-fluid">
            <h2 className="featured-heading text-center mb-5 mt-5">My Mods</h2>
            <div className="row gy-4 justify-content-center">
              <div className="col-xl-5 col-lg-6 col-md-6">
                <h3 className="text-center gallery-headings">
                  Empress Daughters
                </h3>
                <div className="featured-item">
                  <Image
                    src={EmpressDaughters}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Empress Daughters"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <a
                      href="https://www.nexusmods.com/residentevilvillage/mods/390"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        src={EmpressDaughters}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Empress Daughters"
                      />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-xl-5 col-lg-6 col-md-6">
                <h3 className="text-center gallery-headings">
                  Elegant Daughters
                </h3>
                <div className="featured-item">
                  <Image
                    src={ElegantDaughters}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Elegant Daughters"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <a
                      href="https://www.nexusmods.com/residentevilvillage/mods/386"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        src={ElegantDaughters}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Elegant Daughters"
                      />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-xl-5 col-lg-6 col-md-6">
                <h3 className="text-center gallery-headings">
                  Demonic Daughters
                </h3>
                <div className="featured-item">
                  <Image
                    src={DemonicDaughters}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Demonic Daughters"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <a
                      href="https://www.nexusmods.com/residentevilvillage/mods/385"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        src={DemonicDaughters}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Demonic Daughters"
                      />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-xl-5 col-lg-6 col-md-6">
                <h3 className="text-center gallery-headings">
                  Ghostly Daughters
                </h3>
                <div className="featured-item">
                  <Image
                    src={GhostlyDaughters}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Ghostly Daughters"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <a
                      href="https://www.nexusmods.com/residentevilvillage/mods/459"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        src={GhostlyDaughters}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Ghostly Daughters"
                      />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-xl-5 col-lg-6 col-md-6">
                <h3 className="text-center gallery-headings">
                  Long Hairs For Daughters
                </h3>
                <div className="featured-item">
                  <Image
                    src={LongHairsForDaughters}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Long Hairs For Daughters"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <a
                      href="https://drive.google.com/file/d/1MF8Z1LqRTX5CFFiWciaMdxBNRL69KdXU/view?usp=sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        src={LongHairsForDaughters}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Long Hairs For Daughters"
                      />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-xl-5 col-lg-6 col-md-6">
                <h3 className="text-center gallery-headings">
                  Enchanted Daughters
                </h3>
                <div className="featured-item">
                  <Image
                    src={EnchantedDaughters}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Enchanted Daughters"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <a
                      href="https://www.nexusmods.com/residentevilvillage/mods/448"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        src={EnchantedDaughters}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Enchanted Daughters"
                      />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-xl-5 col-lg-6 col-md-6">
                <h3 className="text-center gallery-headings">
                  Scythe For Daughters
                </h3>
                <div className="featured-item">
                  <Image
                    src={ScytheForDaughters}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Scythe For Daughters"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <a
                      href="https://www.nexusmods.com/residentevilvillage/mods/393"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        src={ScytheForDaughters}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Scythe For Daughters"
                      />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-xl-5 col-lg-6 col-md-6">
                <h3 className="text-center gallery-headings">
                  Bela Dimitrescu Over Cassandra And Daniela
                </h3>
                <div className="featured-item">
                  <Image
                    src={BelaDimitrescuOverCassandraAndDaniela}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Bela Dimitrescu Over Cassandra And Daniela"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <a
                      href="https://www.nexusmods.com/residentevilvillage/mods/453"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        src={BelaDimitrescuOverCassandraAndDaniela}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Bela Dimitrescu Over Cassandra And Daniela"
                      />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-xl-5 col-lg-6 col-md-6">
                <h3 className="text-center gallery-headings">
                  Cassandra Dimitrescu Over Bela And Daniela
                </h3>
                <div className="featured-item">
                  <Image
                    src={CassandraDimitrescuOverBelaAndDaniela}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Cassandra Dimitrescu Over Bela And Daniela"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <a
                      href="https://www.nexusmods.com/residentevilvillage/mods/454"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        src={CassandraDimitrescuOverBelaAndDaniela}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Cassandra Dimitrescu Over Bela And Daniela"
                      />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-xl-5 col-lg-6 col-md-6">
                <h3 className="text-center gallery-headings">
                  Daniela Dimitrescu Over Bela And Cassandra
                </h3>
                <div className="featured-item">
                  <Image
                    src={DanielaDimitrescuOverBelaAndCassandra}
                    loading="lazy"
                    className="img-fluid w-100 h-100"
                    alt="Daniela Dimitrescu Over Bela And Cassandra"
                  />
                  <div className="featured-links d-flex align-items-center justify-content-center">
                    <a
                      href="https://www.nexusmods.com/residentevilvillage/mods/455"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        src={DanielaDimitrescuOverBelaAndCassandra}
                        loading="lazy"
                        className="img-fluid w-100 h-100"
                        alt="Daniela Dimitrescu Over Bela And Cassandra"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* End Mods Section */}
        {/* Videos Section */}
        <Videos />
        {/* End Videos Section */}
      </main>
      {/* End #main */}
      <Footer />
      <ScrollToTopButton />
      <Preloader />
    </>
  );
};

export default HomePage;
