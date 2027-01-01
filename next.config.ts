import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel uses its native build output; Cloud Run / AI Studio uses standalone.
  ...(process.env.VERCEL ? {} : { output: "standalone" as const }),
};

export default nextConfig;
