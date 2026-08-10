import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

/** @type {import('next').NextConfig} */
const shared = {};

export default function nextConfig(phase) {
  return {
    ...shared,
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next-production",
    images: {
      unoptimized: true,
    },
  };
}
