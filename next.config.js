/** @type {import('next').NextConfig} */
const withPWA = require('next-pwa')({
  dest: 'public',
  disable: process.env.NODE_ENV === 'development',
  register: true,
  skipWaiting: true,
});

const nextConfig = {
  reactStrictMode: true,
  // Remove swcMinify as it's not needed with Turbopack
  images: {
    domains: ['your-supabase-project.supabase.co'],
  },
  // Enable Turbopack
  experimental: {
    turbo: {}
  }
};

// Only enable PWA in production
module.exports = process.env.NODE_ENV === 'production' 
  ? withPWA(nextConfig) 
  : nextConfig;
