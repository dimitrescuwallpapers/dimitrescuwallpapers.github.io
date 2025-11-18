"use client";

import { createContext, useContext, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Preloader from "@/components/preloader/Preloader";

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
  const [preloaderText2, setPreloaderText2] = useState("");
  const [preloaderText3, setPreloaderText3] = useState("");

  const showPreloader = (text = "", text2 = "", text3 = "") => {
    setPreloaderText(text);
    setPreloaderText2(text2);
    setPreloaderText3(text3);
    setIsPreloaderActive(true);
  };

  const hidePreloader = () => {
    setIsPreloaderActive(false);
    setPreloaderText("");
    setPreloaderText2("");
    setPreloaderText3("");
  };

  // For home page (empty text), show full preloader (isRouteChange=false)
  // For other pages, show route change preloader (isRouteChange=true)
  const isRouteChange = preloaderText !== "";

  return (
    <PreloaderContext.Provider
      value={{ showPreloader, hidePreloader, isPreloaderActive }}
    >
      {children}
      <AnimatePresence mode="wait">
        {isPreloaderActive && (
          <Preloader
            isRouteChange={isRouteChange}
            text={preloaderText}
            text2={preloaderText2}
            text3={preloaderText3}
          />
        )}
      </AnimatePresence>
    </PreloaderContext.Provider>
  );
};
