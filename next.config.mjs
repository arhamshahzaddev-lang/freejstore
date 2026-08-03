/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Vendor imagery is expected to arrive from a CDN / media host once the
    // storefront is wired to a real catalogue. Add hostnames here as they land.
    remotePatterns: [],
  },
};

export default nextConfig;
