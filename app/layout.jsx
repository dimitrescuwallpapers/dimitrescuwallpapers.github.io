// CSS
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "aos/dist/aos.css";
import "./globals.css";

// Components
import AOSInitializer from "@/components/aos_and_bootstrap_initializer";
import AutoScrollToTop from "@/components/auto_scroll_to_top";
import { ReactLenis } from "@/components/lenis";
import { GoogleAnalytics } from "@next/third-parties/google";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata = {
  manifest: "/manifest.json",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SpeedInsights />
        <AOSInitializer />
        <AutoScrollToTop />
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
        <GoogleAnalytics gaId="G-9MXVMCW59Z" />
      </body>
    </html>
  );
}
