"use client";

import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useRef, useEffect } from "react";
import { usePreloader } from "@/components/preloader/PreloaderContext";

const PreloaderLink = ({
  href,
  preloaderText,
  preloaderText2,
  preloaderText3,
  delay = 800,
  showPreloader: shouldShowPreloader = true,
  children,
  onClick,
  ...props
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const { showPreloader, hidePreloader } = usePreloader();
  const navigationTimeoutRef = useRef(null);
  const pendingHrefRef = useRef(null);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (navigationTimeoutRef.current) {
        clearTimeout(navigationTimeoutRef.current);
      }
    };
  }, []);

  const handleClick = (e) => {
    if (onClick) {
      onClick(e);
    }

    // Only handle preloader for internal links
    if (shouldShowPreloader && href && href.startsWith("/")) {
      // Check if we're already on the target route
      const currentPath = pathname?.replace(/\/$/, "") || "";
      const targetPath = href.replace(/\/$/, "");

      // If already on the target route, don't show preloader or navigate
      if (
        currentPath === targetPath ||
        (currentPath === "" && targetPath === "")
      ) {
        e.preventDefault();
        // Ensure any lingering preloader is hidden
        hidePreloader();
        // Scroll to top smoothly when clicking on the same page
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
        return;
      }

      // Prevent clicking the same link multiple times rapidly
      // But allow clicking different links (which will cancel previous navigation)
      if (pendingHrefRef.current === href && navigationTimeoutRef.current) {
        e.preventDefault();
        return;
      }

      e.preventDefault();

      // Clear any pending navigation (allows rapid navigation to different pages)
      if (navigationTimeoutRef.current) {
        clearTimeout(navigationTimeoutRef.current);
        navigationTimeoutRef.current = null;
      }

      // Track the pending href
      pendingHrefRef.current = href;

      // Generate preloader text: empty string for home (full preloader),
      // provided text, or auto-generated from URL path (e.g., "/gallery" → "Gallery")
      const text =
        href === "/"
          ? ""
          : preloaderText ||
            href
              .split("/")
              .filter(Boolean)
              .map(
                (word) =>
                  word.charAt(0).toUpperCase() +
                  word.slice(1).replace(/-/g, " ")
              )
              .join(" ") ||
            "Loading";

      // Set sessionStorage flag FIRST (synchronously) before any async operations
      // This ensures PreloaderWrapper sees it immediately
      if (typeof window !== "undefined") {
        sessionStorage.setItem("headerNavigation", "true");
      }

      // Hide any existing preloader first to ensure clean state
      hidePreloader();

      // Show new preloader immediately (synchronously after hide)
      // Use a microtask to ensure hidePreloader state update is processed first
      Promise.resolve().then(() => {
        showPreloader(text, preloaderText2, preloaderText3);

        // Navigate after delay
        navigationTimeoutRef.current = setTimeout(() => {
          router.push(href);
          // Reset pending href after navigation starts
          setTimeout(() => {
            pendingHrefRef.current = null;
            navigationTimeoutRef.current = null;
          }, 100);
        }, delay);
      });
    }
  };

  // If preloader is disabled or external link, use regular Link behavior
  if (!shouldShowPreloader || !href || !href.startsWith("/")) {
    return (
      <Link href={href} onClick={onClick} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <Link href={href} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
};

export default PreloaderLink;
