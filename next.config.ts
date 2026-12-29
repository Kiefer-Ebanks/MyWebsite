import type { NextConfig } from "next";
import { SUPABASE_URL } from "./lib/supabase-config";

const nextConfig: NextConfig = {
  // Sample storyboards show on Netlify previews only, never on the live site.
  env: { SHOW_SAMPLES: process.env.CONTEXT === "deploy-preview" ? "1" : "" },
  images: {
    qualities: [75, 85],
    remotePatterns: [
      new URL("/storage/v1/object/public/media/**", SUPABASE_URL),
    ],
  },
};

export default nextConfig;
