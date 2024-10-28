import dynamic from "next/dynamic";
import { JsonLd } from "react-schemaorg";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Preloader from "@/components/preloader";
import ScrollToTopButton from "@/components/scroll_to_top";
import DanielaMain from "@/img/gallery/Daniela-Dimitrescu/Long-Hairs/Landscapes/Daniela-Black-Brunette.jpg";

const Lightboxandmasonary = dynamic(
  () => import("@/components/Lightboxandmasonary"),
  { ssr: false }
);

const githubRepoUrl = `https://api.github.com/repos/dimitrescuwallpapers/Daniela-Landscapes/contents/Long-Hairs/Original-Brunette`;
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

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${DanielaMain.src}`;

export const generateMetadata = () => {
  return {
    title:
      "Daniela Dimitrescu - Original Dress Brunette Long Hairs - Landscapes",
    description:
      "Thousands of Unique Daniela Dimitrescu Original Dress Brunette Long Hairs Landscape Wallpapers from Resident Evil Village. Immerse yourself in the extraordinary world of Daniela Dimitrescu Wallpapers, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
    keywords:
      "Daniela Dimitrescu Wallpapers, Daniela Dimitrescu Wallpapers Black, Daniela Dimitrescu Wallpapers Original Dress Brunette, Dimitrescu Daughters Wallpapers, Daniela Dimitrescu Fan Art, Daniela Dimitrescu Pictures, Daniela Dimitrescu New Pictures, Daniela Dimitrescu Pics, Daniela Dimitrescu New Pics, Daniela Dimitrescu New Wallpaper, Daniela Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
    openGraph: {
      title:
        "Daniela Dimitrescu - Original Dress Brunette Long Hairs - Landscapes",
      description:
        "Thousands of Unique Daniela Dimitrescu Original Dress Brunette Long Hairs Landscape Wallpapers from Resident Evil Village. Immerse yourself in the extraordinary world of Daniela Dimitrescu Wallpapers, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/gallery/daniela-dimitrescu/landscapes/long-hairs/original-brunette",
      siteName:
        "Daniela Dimitrescu - Original Dress Brunette Long Hairs - Landscapes",
      type: "website",
    },
    twitter: {
      card: twittercardimg,
      site: "@DimitrescuWallpapers",
      title:
        "Daniela Dimitrescu - Original Dress Brunette Long Hairs - Landscapes",
      description:
        "Thousands of Unique Daniela Dimitrescu Original Dress Brunette Long Hairs Landscape Wallpapers from Resident Evil Village. Immerse yourself in the extraordinary world of Daniela Dimitrescu Wallpapers, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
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

const DanielaDimitrescuBlackLandscapes = async () => {
  const images = await fetchImages();

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Daniela Dimitrescu - Original Dress Brunette Long Hairs - Landscapes",
    url: "https://dimitrescuwallpapers.vercel.app/gallery/daniela-dimitrescu/landscapes/long-hairs/original-brunette",
    description:
      "Thousands of Unique Daniela Dimitrescu Original Dress Brunette Long Hairs Landscape Wallpapers from Resident Evil Village. Immerse yourself in the extraordinary world of Daniela Dimitrescu Wallpapers, offering stunning designs that will leave you in awe. Download for free and give your devices a remarkable makeover today.",
    image: twittercardimg,
    author: {
      "@type": "Person",
      name: "DEXBTHO",
    },
    keywords:
      "Daniela Dimitrescu Wallpapers, Daniela Dimitrescu Wallpapers Black, Daniela Dimitrescu Wallpapers Black Dress, Dimitrescu Daughters Wallpapers, Daniela Dimitrescu Fan Art, Daniela Dimitrescu Pictures, Daniela Dimitrescu New Pictures, Daniela Dimitrescu Pics, Daniela Dimitrescu New Pics, Daniela Dimitrescu New Wallpaper, Daniela Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
  };

  return (
    <>
      <JsonLd item={websiteSchema} />
      <Header />
      <main id="main" data-aos="fade-up" data-aos-delay={150}>
        <div className="page-header d-flex align-items-center">
          <div className="container position-relative">
            <div className="row d-flex justify-content-center">
              <div className="col-lg-6 text-center">
                <h1 className="main-headings">
                  Daniela Dimitrescu <br /> Original Dress Brunette
                </h1>
              </div>
            </div>
          </div>
        </div>
        {/* Gallery Section */}
        <Lightboxandmasonary images={images} />
      </main>
      <Footer />
      <ScrollToTopButton />
      <Preloader images={images} />
    </>
  );
};

export default DanielaDimitrescuBlackLandscapes;
