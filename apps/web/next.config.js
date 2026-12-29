/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@geogames/engine', '@geogames/geo-data']
};

module.exports = nextConfig;
