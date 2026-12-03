import type { NextConfig } from 'next';

import { env } from './src/shared/config/env';

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/auth/:path*',
        destination: `${env.BACKEND_URL}/auth/:path*`
      },
      {
        source: '/api/:path*',
        destination: `${env.BACKEND_URL}/:path*`
      }
    ];
  },

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com'
      },
      {
        protocol: 'https',
        hostname: '**.googleusercontent.com'
      }
    ]
  }
};

export default nextConfig;
