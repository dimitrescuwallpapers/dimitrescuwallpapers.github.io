"use client";

import { createContext, useContext, useState, useRef } from "react";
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
  const [preloaderKey, setPreloaderKey] = useState(0);
  const contentReadyCallbackRef = useRef(null);

  const showPreloader = (text = "", text2 = "", text3 = "") => {
    // If a preloader is already active, immediately unmount it first
    // then mount the new one. This prevents waiting for exit animation.
    if (isPreloaderActive) {
      // Immediately hide the old preloader
      setIsPreloaderActive(false);
      // Force a new key for the new preloader
      setPreloaderKey((prev) => prev + 1);
      // In the next frame, show the new preloader
      // This ensures the old one is removed from DOM first
      requestAnimationFrame(() => {
        setPreloaderText(text);
        setPreloaderText2(text2);
        setPreloaderText3(text3);
        setIsPreloaderActive(true);
      });
    } else {
      // Normal case: no preloader active, just show it
      setPreloaderKey((prev) => prev + 1);
      setPreloaderText(text);
      setPreloaderText2(text2);
      setPreloaderText3(text3);
      setIsPreloaderActive(true);
    }
  };

  const hidePreloader = () => {
    setIsPreloaderActive(false);
    setPreloaderText("");
    setPreloaderText2("");
    setPreloaderText3("");
  };

  // Signal content is ready for context-based preloader
  const signalContentReady = () => {
    if (contentReadyCallbackRef.current) {
      contentReadyCallbackRef.current();
    }
  };

  // For home page (empty text), show full preloader (isRouteChange=false)
  // For other pages, show route change preloader (isRouteChange=true)
  const isRouteChange = preloaderText !== "";

  return (
    <PreloaderContext.Provider
      value={{
        showPreloader,
        hidePreloader,
        isPreloaderActive,
        signalContentReady,
      }}
    >
      {children}
      <AnimatePresence>
        {isPreloaderActive && (
          <Preloader
            key={preloaderKey}
            isRouteChange={isRouteChange}
            text={preloaderText}
            text2={preloaderText2}
            text3={preloaderText3}
            contentReadyCallbackRef={contentReadyCallbackRef}
          />
        )}
      </AnimatePresence>
    </PreloaderContext.Provider>
  );
};
