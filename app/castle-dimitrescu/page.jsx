import { getWallpaperImages } from "@/lib/gallery-images";
import { JsonLd } from "react-schemaorg";
import Preloader from "@/components/LegacyPreloader/preloader";
import Video from "./video";
import Castledimitrescuimg from "@/img/Castle-Dimitrescu/Featured.jpg";
import Lightboxandmasonary from "@/components/LightboxandmasonaryClient";

const githubRepoUrl = `https://api.github.com/repos/dimitrescuwallpapers/Castle-Dimitrescu/contents`;

const twittercardimg = `${process.env.SITE_ORIGIN}${Castledimitrescuimg.src}`;

export const generateMetadata = () => {
  return {
    title: "Castle Dimitrescu",
    description:
      "Discover Thousands of Stunning Castle Dimitrescu Wallpapers from Resident Evil Village. our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
    keywords:
      "Castle Dimitrescu Wallpapers, Castle Dimitrescu Wallpapers Black, Castle Dimitrescu Wallpapers, Dimitrescu Daughters Wallpapers, Castle Dimitrescu Fan Art, Castle Dimitrescu Pictures, Castle Dimitrescu New Pictures, Castle Dimitrescu Pics, Castle Dimitrescu New Pics, Castle Dimitrescu New Wallpaper, Castle Dimitrescu New Wallpapers, Resident Evil Village Daughters Wallpaper, Lady Dimitrescu's Daughters Wallpapers, Resident Evil 8 Daughters Images, Dimitrescu Family Wallpapers, Resident Evil Village Daughters Art, High Quality Dimitrescu Daughters Wallpapers, HD Dimitrescu Daughters Wallpapers, RE8 Daughters Wallpapers",
    openGraph: {
      title: "Castle Dimitrescu",
      description:
        "Discover Thousands of Stunning Castle Dimitrescu Wallpapers from Resident Evil Village. our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers",
        },
      ],
      url: `${process.env.SITE_URL}/castle-dimitrescu`,
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Castle Dimitrescu",
      description:
        "Discover Thousands of Stunning Castle Dimitrescu Wallpapers from Resident Evil Village. our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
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
  const images = await getWallpaperImages(githubRepoUrl);

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Castle Dimitrescu",
    url: `${process.env.SITE_URL}/castle-dimitrescu`,
    description:
      "Discover Thousands of Stunning Castle Dimitrescu Wallpapers from Resident Evil Village. our unique collection offers stunning and mesmerizing wallpapers that will transform your devices. Download your favorite wallpapers for free and immerse yourself in the extraordinary world of Dimitrescu Wallpapers.",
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
      <Preloader images={images} />
    </>
  );
};

export default Castledimitrescu;
