import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  env: {
    DATABASE_URL:
      "postgresql://neondb_owner:npg_vCfhdQ2nMtT8@ep-rapid-union-ad9jrpt7-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
    GEMINI_API_KEY: "AIzaSyAxK1O3ekrJQjHfB_StMV1uyq6uMkvsC3c",
  },
};

export default nextConfig;
