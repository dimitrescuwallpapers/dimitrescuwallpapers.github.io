import { getWallpaperImages } from "@/lib/gallery-images";
import { JsonLd } from "react-schemaorg";
import Preloader from "@/components/LegacyPreloader/preloader";
import DanielaMain from "@/img/gallery/Daniela-Dimitrescu/Long-Hairs/Landscapes/Daniela-Human-Brunette.jpg";
import Lightboxandmasonary from "@/components/LightboxandmasonaryClient";

const githubRepoUrl = `https://api.github.com/repos/dimitrescuwallpapers/Daniela-Landscapes/contents/Long-Hairs/Human-Brunette`;

const twittercardimg = `${process.env.SITE_ORIGIN}${DanielaMain.src}`;

export const generateMetadata = () => {
  return {
    title:
      "Daniela Dimitrescu - Black Dress Human Brunette Long Hairs - Landscapes",
    description:
      "Discover Thousands of Stunning Daniela Dimitrescu Black Dress Human Brunette Long Hairs Landscape Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    keywords:
      "Daniela Dimitrescu Wallpapers, Daniela Dimitrescu Wallpapers Black, Daniela Dimitrescu Wallpapers Black Dress Human Brunette, Dimitrescu Daughters Wallpapers, Daniela Dimitrescu Fan Art, Daniela Dimitrescu Pictures, Daniela Dimitrescu New Pictures, Daniela Dimitrescu Pics, Daniela Dimitrescu New Pics, Daniela Dimitrescu New Wallpaper, Daniela Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
    openGraph: {
      title:
        "Daniela Dimitrescu - Black Dress Human Brunette Long Hairs - Landscapes",
      description:
        "Discover Thousands of Stunning Daniela Dimitrescu Black Dress Human Brunette Long Hairs Landscape Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: `${process.env.SITE_URL}/gallery/daniela-dimitrescu/landscapes/long-hairs/human-brunette`,
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title:
        "Daniela Dimitrescu - Black Dress Human Brunette Long Hairs - Landscapes",
      description:
        "Discover Thousands of Stunning Daniela Dimitrescu Black Dress Human Brunette Long Hairs Landscape Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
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
  const images = await getWallpaperImages(githubRepoUrl);

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Daniela Dimitrescu - Black Dress Human Brunette Long Hairs - Landscapes",
    url: `${process.env.SITE_URL}/gallery/daniela-dimitrescu/landscapes/long-hairs/human-brunette`,
    description:
      "Discover Thousands of Stunning Daniela Dimitrescu Black Dress Human Brunette Long Hairs Landscape Wallpapers from Resident Evil Village. Our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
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
      <main id="main" data-aos="fade-up" data-aos-delay={150}>
        <div className="page-header d-flex align-items-center">
          <div className="container position-relative">
            <div className="row d-flex justify-content-center">
              <div className="col-lg-6 text-center">
                <h1 className="main-headings">
                  Daniela Dimitrescu <br /> Black Dress Human Brunette
                </h1>
              </div>
            </div>
          </div>
        </div>
        {/* Gallery Section */}
        <Lightboxandmasonary images={images} />
      </main>
      <Preloader images={images} />
    </>
  );
};

export default DanielaDimitrescuBlackLandscapes;
