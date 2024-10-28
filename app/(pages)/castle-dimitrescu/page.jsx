import dynamic from "next/dynamic";
import { JsonLd } from "react-schemaorg";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Preloader from "@/components/preloader";
import ScrollToTopButton from "@/components/scroll_to_top";
import Video from "./video";
import Castledimitrescuimg from "@/img/Castle-Dimitrescu/Featured.webp";

const Lightboxandmasonary = dynamic(
  () => import("@/components/Lightboxandmasonary"),
  { ssr: false }
);

const githubRepoUrl = `https://api.github.com/repos/dimitrescuwallpapers/Castle-Dimitrescu/contents`;
const personalAccessToken = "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";

const fetchImages = async () => {
  try {
    const response = await fetch(githubRepoUrl, {
      headers: {
        Authorization: `token ${personalAccessToken}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Error fetching images: ${response.statusText}`);
    }

    const data = await response.json();

    const imageUrls = data
      .filter((file) => file.name.match(/\.(jpg|jpeg|png|webp)$/))
      .map((file) => file.download_url);

    imageUrls.sort((a, b) => {
      const aNum = parseInt(
        a.match(/gallery-(\d+)\.jpg|\.jpeg|\.png|\.webp/)[1]
      );
      const bNum = parseInt(
        b.match(/gallery-(\d+)\.jpg|\.jpeg|\.png|\.webp/)[1]
      );
      return aNum - bNum;
    });

    return imageUrls;
  } catch (error) {
    console.error(error);
  }
};

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${Castledimitrescuimg.src}`;

export const generateMetadata = () => {
  return {
    title: "Castle Dimitrescu",
    description:
      "Thousands of Unique Castle Dimitrescu Landscape Wallpapers from Resident Evil Village. Immerse yourself in the extraordinary world of Castle Dimitrescu Wallpapers, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
    keywords:
      "Castle Dimitrescu Wallpapers, Castle Dimitrescu Wallpapers Black, Castle Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Castle Dimitrescu Fan Art, Castle Dimitrescu Pictures, Castle Dimitrescu New Pictures, Castle Dimitrescu Pics, Castle Dimitrescu New Pics, Castle Dimitrescu New Wallpaper, Castle Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
    openGraph: {
      title: "Castle Dimitrescu",
      description:
        "Thousands of Unique Castle Dimitrescu Landscape Wallpapers from Resident Evil Village. Immerse yourself in the extraordinary world of Castle Dimitrescu Wallpapers, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/castle-dimitrescu",
      siteName: "Castle Dimitrescu",
      type: "website",
    },
    twitter: {
      card: twittercardimg,
      site: "@DimitrescuWallpapers",
      title: "Castle Dimitrescu",
      description:
        "Thousands of Unique Castle Dimitrescu Landscape Wallpapers from Resident Evil Village. Immerse yourself in the extraordinary world of Castle Dimitrescu Wallpapers, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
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

const Castledimitrescu = async () => {
  const images = await fetchImages();

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Castle Dimitrescu",
    url: "https://dimitrescuwallpapers.vercel.app/castle-dimitrescu",
    description:
      "Thousands of Unique Castle Dimitrescu Landscape Wallpapers from Resident Evil Village. Immerse yourself in the extraordinary world of Castle Dimitrescu Wallpapers, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
    image: twittercardimg,
    author: {
      "@type": "Person",
      name: "DEXBTHO",
    },
    keywords:
      "Castle Dimitrescu Wallpapers, Castle Dimitrescu Wallpapers Black, Castle Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Castle Dimitrescu Fan Art, Castle Dimitrescu Pictures, Castle Dimitrescu New Pictures, Castle Dimitrescu Pics, Castle Dimitrescu New Pics, Castle Dimitrescu New Wallpaper, Castle Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
  };

  return (
    <>
      <JsonLd item={websiteSchema} />
      <Header />
      <main id="main" data-aos="fade-up" data-aos-delay={150}>
        {/* Page Header */}
        <div className="page-header d-flex align-items-center">
          <div className="container position-relative">
            <div className="row d-flex justify-content-center">
              <div className="col-lg-6 text-center">
                <h1 className="main-headings">
                  Castle Dimitrescu <br />
                </h1>
              </div>
            </div>
          </div>
        </div>

        {/* Gallery Section */}
        <Lightboxandmasonary images={images} />

        {/* Video Section */}
        <Video />
      </main>
      <Footer />
      <ScrollToTopButton />
      <Preloader totalImages={images.length} />
    </>
  );
};

export default Castledimitrescu;
