import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Mengizinkan IP lokal kamu untuk mengakses resource development Next.js
  allowedDevOrigins: ['192.168.0.121', '192.168.0.121:3000']
};

export default nextConfig;