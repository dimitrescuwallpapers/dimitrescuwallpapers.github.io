"use client";

import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useRef, useEffect } from "react";
import { useLegacyPreloader } from "./LegacyPreloaderContext";

// function to normalize paths (remove trailing slashes)
const normalizePath = (path) => {
  return path?.replace(/\/$/, "") || "";
};

// function to check if paths are the same
const arePathsEqual = (path1, path2) => {
  const normalized1 = normalizePath(path1);
  const normalized2 = normalizePath(path2);
  return (
    normalized1 === normalized2 || (normalized1 === "" && normalized2 === "")
  );
};

const LegacyPreloaderLink = ({
  href,
  delay = 800,
  showPreloader: shouldShowPreloader = true,
  children,
  onClick,
  ...props
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const { startNavigation, endNavigation } = useLegacyPreloader();
  const navigationTimeoutRef = useRef(null);
  const resetTimeoutRef = useRef(null);
  const pendingHrefRef = useRef(null);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (navigationTimeoutRef.current) {
        clearTimeout(navigationTimeoutRef.current);
        navigationTimeoutRef.current = null;
      }
      if (resetTimeoutRef.current) {
        clearTimeout(resetTimeoutRef.current);
        resetTimeoutRef.current = null;
      }
      pendingHrefRef.current = null;
    };
  }, []);

  const handleClick = (e) => {
    if (onClick) {
      onClick(e);
    }

    // Only handle preloader for internal links
    if (shouldShowPreloader && href && href.startsWith("/")) {
      // Check if we're already on the target route
      if (arePathsEqual(pathname, href)) {
        e.preventDefault();
        // Ensure any lingering preloader is hidden
        endNavigation();
        // Scroll to top smoothly when clicking on the same page
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
        return;
      }

      // Prevent clicking the same link multiple times rapidly
      if (pendingHrefRef.current === href && navigationTimeoutRef.current) {
        e.preventDefault();
        return;
      }

      e.preventDefault();

      // Clear any pending navigation and reset timeout
      if (navigationTimeoutRef.current) {
        clearTimeout(navigationTimeoutRef.current);
        navigationTimeoutRef.current = null;
      }
      if (resetTimeoutRef.current) {
        clearTimeout(resetTimeoutRef.current);
        resetTimeoutRef.current = null;
      }

      // Track the pending href
      pendingHrefRef.current = href;

      // Start the navigation animation (preloader will show at 0%)
      startNavigation();

      // Navigate after delay (default 800ms)
      navigationTimeoutRef.current = setTimeout(() => {
        router.push(href);
        // Reset pending href after navigation starts (100ms delay)
        resetTimeoutRef.current = setTimeout(() => {
          pendingHrefRef.current = null;
          navigationTimeoutRef.current = null;
          resetTimeoutRef.current = null;
        }, 100);
      }, delay);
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

export default LegacyPreloaderLink;
