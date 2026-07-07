import { createAuthClient } from "better-auth/react";

// Same-origin in the browser (works locally and on Vercel with no config);
// falls back to the configured app URL during SSR.
export const authClient = createAuthClient({
  baseURL:
    typeof window !== "undefined"
      ? window.location.origin
      : (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
});
