"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { usePreloader } from "@/components/preloader/PreloaderContext";

const PreloaderLink = ({
  href,
  preloaderText,
  delay = 800,
  showPreloader: shouldShowPreloader = true,
  children,
  onClick,
  ...props
}) => {
  const router = useRouter();
  const { showPreloader } = usePreloader();

  const handleClick = (e) => {
    if (onClick) {
      onClick(e);
    }

    // Only handle preloader for internal links
    if (shouldShowPreloader && href && href.startsWith("/")) {
      e.preventDefault();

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

      // Mark that we're navigating from this link (so PreloaderWrapper knows to skip)
      if (typeof window !== "undefined") {
        sessionStorage.setItem("headerNavigation", "true");
      }

      // Show preloader
      showPreloader(text);

      // Navigate after delay
      setTimeout(() => {
        router.push(href);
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

export default PreloaderLink;
