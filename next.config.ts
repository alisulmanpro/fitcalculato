import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  async redirects() {
    return [
      { source: '/zone-two-heart-rate-calculator', destination: '/calculators/zone-2-heart-rate-calculator', permanent: true },
      { source: '/zone-2-heart-rate-calculator', destination: '/calculators/zone-2-heart-rate-calculator', permanent: true },
      { source: '/vo2-max-calculator', destination: '/calculators/vo2-max-calculator', permanent: true },
      { source: '/tools/vo2-max', destination: '/calculators/vo2-max-calculator', permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
