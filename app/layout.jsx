// CSS
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "aos/dist/aos.css";
import "./globals.css";

// Components
import AOSInitializer from "@/components/aos_and_bootstrap_initializer";
import ScrollToTopButton from "@/components/scroll_to_top";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { ReactLenis } from "@/components/lenis";
import { GoogleAnalytics } from "@next/third-parties/google";
import PreloaderProviderWrapper from "@/components/preloader/PreloaderProviderWrapper";
import { LegacyPreloaderProvider } from "@/components/LegacyPreloader/LegacyPreloaderContext";
import NavigationPreloader from "@/components/LegacyPreloader/NavigationPreloader";

export const metadata = {
  manifest: `${process.env.NEXT_PUBLIC_BASE_PATH}/manifest.json`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AOSInitializer />
        <LegacyPreloaderProvider>
          <NavigationPreloader />
          <PreloaderProviderWrapper>
            <Header />
            <ReactLenis
              root
              options={{
                lerp: 0.05,
                smooth: true,
                duration: 1.2,
                mouseMultiplier: 1.2,
                touchMultiplier: 1.2,
                smoothTouch: true,
              }}
            >
              {children}
            </ReactLenis>
            <Footer />
            <ScrollToTopButton />
          </PreloaderProviderWrapper>
        </LegacyPreloaderProvider>
        <GoogleAnalytics gaId="G-9MXVMCW59Z" />
      </body>
    </html>
  );
}
