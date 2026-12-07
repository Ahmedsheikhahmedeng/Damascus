import type { NextConfig } from 'next';

const isPages = process.env.GITHUB_PAGES === 'true';

const nextConfig: NextConfig = {
  trailingSlash: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: isPages ? '/Damascus' : '',
    NEXT_PUBLIC_SITE_URL: isPages
      ? 'https://ahmedsheikhahmedeng.github.io/Damascus'
      : 'https://sam-monografi.tr',
  },
  ...(isPages
    ? {
        output: 'export',
        basePath: '/Damascus',
        images: { unoptimized: true },
      }
    : {
        images: {
          formats: ['image/avif', 'image/webp'],
          qualities: [68, 75],
        },
      }),
};

export default nextConfig;
