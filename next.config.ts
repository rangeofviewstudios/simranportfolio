import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Vercel's image optimizer returns 402 (team quota used up), so serve the pre-sized files in /public as-is.
  images: { unoptimized: true },
};

export default nextConfig;
