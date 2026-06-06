/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'localhost:3000',
      'invite.shubhviah.com',
      'res.cloudinary.com',
      'vercel.com',
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  swcMinify: true,
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_APP_URL: process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'http://localhost:3000',
  },
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [{
          key: 'Cache-Control',
          value: 'public, s-maxage=10, stale-while-revalidate=59',
        }],
      },
      {
        source: '/invite/:path*',
        headers: [{
          key: 'Cache-Control',
          value: 'public, s-maxage=60, stale-while-revalidate=120',
        }],
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [{
        source: '/invite/:slug',
        destination: '/public/invite/:slug',
      }],
    };
  },
};

module.exports = nextConfig;
