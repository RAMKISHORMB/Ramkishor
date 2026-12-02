/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    imgOptTimeoutInSeconds: 30,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
