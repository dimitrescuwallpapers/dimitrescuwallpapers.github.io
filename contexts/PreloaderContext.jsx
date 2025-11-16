"use client";

import { createContext, useContext, useState } from "react";
import { AnimatePresence } from "framer-motion";
import HomePreloader from "@/components/preloader/preloader";

const PreloaderContext = createContext(null);

export const usePreloader = () => {
  const context = useContext(PreloaderContext);
  if (!context) {
    throw new Error("usePreloader must be used within PreloaderProvider");
  }
  return context;
};

export const PreloaderProvider = ({ children }) => {
  const [isPreloaderActive, setIsPreloaderActive] = useState(false);
  const [preloaderText, setPreloaderText] = useState("");

  const showPreloader = (text = "") => {
    setPreloaderText(text);
    setIsPreloaderActive(true);
  };

  const hidePreloader = () => {
    setIsPreloaderActive(false);
    setPreloaderText("");
  };

  return (
    <PreloaderContext.Provider
      value={{ showPreloader, hidePreloader, isPreloaderActive }}
    >
      {children}
      <AnimatePresence mode="wait">
        {isPreloaderActive && (
          <HomePreloader isRouteChange={true} text={preloaderText} />
        )}
      </AnimatePresence>
    </PreloaderContext.Provider>
  );
};
