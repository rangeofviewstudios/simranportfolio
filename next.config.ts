import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Vercel's image optimizer returns 402 (team quota used up), so serve the pre-sized files in /public as-is.
  images: { unoptimized: true },
  // The Made Together deck is a static page copied into public/made-together by scripts/copy-deck.mjs.
  async rewrites() {
    return [{ source: '/made-together', destination: '/made-together/index.html' }];
  },
};

export default nextConfig;
