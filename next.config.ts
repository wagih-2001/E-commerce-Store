import type { NextConfig } from 'next';

const backendUrl = process.env.BACKEND_URL;

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      // Auth endpoints: preserve /auth path for cookie compatibility
      {
        source: '/auth/:path*',
        destination: `${backendUrl}/auth/:path*`
      },

      // Other backend endpoints
      {
        source: '/api/:path*',
        destination: `${backendUrl}/:path*`
      }
    ];
  },

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com'
      }
    ]
  }
};

export default nextConfig;
