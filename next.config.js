/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['dgalywyr863hv.cloudfront.net', 'lh3.googleusercontent.com'],
  },
}

module.exports = nextConfig
