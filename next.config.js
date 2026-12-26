/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "solomonhomeservices.com" }],
  },
};

module.exports = nextConfig;
