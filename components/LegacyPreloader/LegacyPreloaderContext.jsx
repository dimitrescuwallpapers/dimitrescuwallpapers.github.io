"use client";

import { createContext, useContext, useState } from "react";

const LegacyPreloaderContext = createContext(null);

export const useLegacyPreloader = () => {
  const context = useContext(LegacyPreloaderContext);
  if (!context) {
    throw new Error(
      "useLegacyPreloader must be used within LegacyPreloaderProvider"
    );
  }
  return context;
};

export const LegacyPreloaderProvider = ({ children }) => {
  const [isNavigating, setIsNavigating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isLoadingImages, setIsLoadingImages] = useState(false);

  const startNavigation = () => {
    setIsNavigating(true);
    setProgress(0);
    setIsLoadingImages(false);
  };

  const endNavigation = () => {
    setIsNavigating(false);
    setIsLoadingImages(true);
  };

  const updateProgress = (newProgress) => {
    setProgress(newProgress);
  };

  const completeLoading = () => {
    setIsLoadingImages(false);
    setProgress(0);
  };

  return (
    <LegacyPreloaderContext.Provider
      value={{
        isNavigating,
        isLoadingImages,
        progress,
        startNavigation,
        endNavigation,
        updateProgress,
        completeLoading,
      }}
    >
      {children}
    </LegacyPreloaderContext.Provider>
  );
};
