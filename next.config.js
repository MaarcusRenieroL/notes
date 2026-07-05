/** @type {import('next').NextConfig} */

import createJiti from "jiti";
import { fileURLToPath } from "node:url";

const jiti = createJiti(fileURLToPath(import.meta.url));
jiti("./src/env/index.ts");

    
const nextConfig = {};

export default nextConfig;
