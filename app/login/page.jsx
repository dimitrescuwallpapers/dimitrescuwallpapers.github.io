import PreloaderWrapper from "@/components/preloader/PreloaderWrapper";
import { JsonLd } from "react-schemaorg";
import DanielaMain from "@/img/gallery/Daniela-Dimitrescu/Daniela-Main.jpg";
import LoginForm from "./LoginForm";

const twittercardimg = `https://dimitrescuwallpapers.vercel.app${DanielaMain.src}`;

export const generateMetadata = () => {
  return {
    title: "Dimitrescu Wallpapers - Login",
    description:
      "Sign in to Dimitrescu Wallpapers to write reviews and share your thoughts. Join our community of Resident Evil Village fans and discover stunning wallpapers of Bela, Cassandra, and Daniela Dimitrescu.",
    keywords:
      "Dimitrescu Wallpapers Login, Sign In, Write Reviews, Resident Evil Village, Bela Dimitrescu, Cassandra Dimitrescu, Daniela Dimitrescu",
    openGraph: {
      title: "Dimitrescu Wallpapers - Login",
      description:
        "Sign in to Dimitrescu Wallpapers to write reviews and share your thoughts. Join our community of Resident Evil Village fans and discover stunning wallpapers of Bela, Cassandra, and Daniela Dimitrescu.",
      images: [
        {
          url: twittercardimg,
          alt: "Dimitrescu Wallpapers Login",
        },
      ],
      url: "https://dimitrescuwallpapers.vercel.app/login",
      siteName: "Dimitrescu Wallpapers",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@DimitrescuWallpapers",
      title: "Dimitrescu Wallpapers - Login",
      description:
        "Sign in to Dimitrescu Wallpapers to write reviews and share your thoughts. Join our community of Resident Evil Village fans and discover stunning wallpapers of Bela, Cassandra, and Daniela Dimitrescu.",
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

const LoginPage = () => {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Dimitrescu Wallpapers - Login",
    url: "https://dimitrescuwallpapers.vercel.app/login",
    description:
      "Sign in to Dimitrescu Wallpapers to write reviews and share your thoughts. Join our community of Resident Evil Village fans and discover stunning wallpapers of Bela, Cassandra, and Daniela Dimitrescu.",
    image: twittercardimg,
    author: {
      "@type": "Person",
      name: "DEXBTHO",
    },
    keywords:
      "Dimitrescu Wallpapers Login, Sign In, Write Reviews, Resident Evil Village, Bela Dimitrescu, Cassandra Dimitrescu, Daniela Dimitrescu",
  };

  return (
    <PreloaderWrapper isRouteChange={true} text="Login">
      <JsonLd item={websiteSchema} />
      <main id="main" data-aos="fade-up" data-aos-delay={150}>
        {/* ======= Login Section ======= */}
        <section id="login" className="login">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-6 col-md-8">
                <div className="login-container">
                  <div className="section-header text-center">
                    <h2>Welcome Back</h2>
                    <p>Sign in to share your thoughts</p>
                  </div>

                  <LoginForm />
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* End Login Section */}
      </main>
      {/* End #main */}
    </PreloaderWrapper>
  );
};

export default LoginPage;
