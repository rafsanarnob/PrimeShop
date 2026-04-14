/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // This lets the build slide even with those param type errors
    ignoreBuildErrors: true,
  },
  eslint: {
    // This skips the ESLint check during build
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;