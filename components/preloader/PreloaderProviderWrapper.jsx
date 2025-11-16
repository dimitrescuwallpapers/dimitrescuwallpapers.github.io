"use client";

import { PreloaderProvider } from "@/components/preloader/PreloaderContext";

export default function PreloaderProviderWrapper({ children }) {
  return <PreloaderProvider>{children}</PreloaderProvider>;
}
