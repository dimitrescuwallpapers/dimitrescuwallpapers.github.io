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
import { SpeedInsights } from "@vercel/speed-insights/next";
import { auth } from "@/auth";
import { SessionProvider } from "next-auth/react";
import PreloaderProviderWrapper from "@/components/preloader/PreloaderProviderWrapper";
import { LegacyPreloaderProvider } from "@/components/LegacyPreloader/LegacyPreloaderContext";
import NavigationPreloader from "@/components/LegacyPreloader/NavigationPreloader";

export const metadata = {
  manifest: "/manifest.json",
};

export default async function RootLayout({ children }) {
  const session = await auth();
  return (
    <SessionProvider session={session}>
      <html lang="en">
        <body>
          <SpeedInsights />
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
    </SessionProvider>
  );
}
