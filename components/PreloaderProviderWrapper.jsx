"use client";

import { PreloaderProvider } from "@/contexts/PreloaderContext";

export default function PreloaderProviderWrapper({ children }) {
  return <PreloaderProvider>{children}</PreloaderProvider>;
}
