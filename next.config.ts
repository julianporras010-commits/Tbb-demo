import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // AVIF pesa ~30-40 % menos que WebP con la misma calidad (importa en 4G).
    formats: ['image/avif', 'image/webp'],
    qualities: [60, 75, 85],
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
