"use client";

import dynamic from "next/dynamic";

const Lightboxandmasonary = dynamic(
  () => import("@/components/Lightboxandmasonary"),
  { ssr: false }
);

export default Lightboxandmasonary;