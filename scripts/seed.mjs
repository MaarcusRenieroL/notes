// Runs the TypeScript seed with jiti (same loader next.config uses) after
// loading environment variables from .env.
import { config } from "dotenv";
import { expand } from "dotenv-expand";
import createJiti from "jiti";
import { fileURLToPath } from "node:url";

expand(config());

const jiti = createJiti(fileURLToPath(import.meta.url));
jiti("../src/server/db/seed.ts");
