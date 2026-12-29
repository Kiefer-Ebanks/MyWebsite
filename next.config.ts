import type { NextConfig } from "next";
import { SUPABASE_URL } from "./lib/supabase-config";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 85],
    remotePatterns: [
      new URL("/storage/v1/object/public/media/**", SUPABASE_URL),
    ],
  },
};

export default nextConfig;
