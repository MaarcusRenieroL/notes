/** @type {import('next').NextConfig} */

import createJiti from "jiti";
import { fileURLToPath } from "node:url";

const jiti = createJiti(fileURLToPath(import.meta.url));
jiti("./src/env/index.ts");

const nextConfig = {
  // The legacy ESLint config is broken; Next 16 build does not lint, but keep
  // this so a Vercel build never fails on linting.
  eslint: { ignoreDuringBuilds: true },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "*.ufs.sh" }],
  },
};

export default nextConfig;
