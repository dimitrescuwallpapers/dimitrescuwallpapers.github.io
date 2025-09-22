import { JsonLd } from "react-schemaorg";
import Footer from "@/components/footer";
import Preloader from "@/components/preloader";
import ScrollToTopButton from "@/components/scroll_to_top";
import HomeNavbar from "@/components/home_navbar";
import Carousel from "@/components/main_page_components/carousel";
import DanielaMain from "@/img/gallery/Daniela-Dimitrescu/Daniela-Main.jpg";
import FeaturedSection from "@/components/main_page_components/featured";
import CastleDimitrescuSection from "@/components/main_page_components/castle";
import AiCharacters from "@/components/main_page_components/aicharacters";
import StoriesSection from "@/components/main_page_components/stories";
import ModsSection from "@/components/main_page_components/mods";
import Previews from "@/components/main_page_components/previews";
import Testimonials from "@/components/main_page_components/testimonials";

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
      <style>
        {`
          ::-webkit-scrollbar {
            display: none; /* Hides scrollbar */
          }
        `}
      </style>
      <JsonLd item={websiteSchema} />
      <HomeNavbar />
      <Carousel />
      <main id="main">
        <FeaturedSection />
        <CastleDimitrescuSection />
        <AiCharacters />
        <StoriesSection />
        <ModsSection />
        <Previews />
        <Testimonials />
      </main>
      <Footer />
      <ScrollToTopButton />
      <Preloader />
    </>
  );
};

export default HomePage;
