/** @type {import('next').NextConfig} */
const nextConfig = {
  agentRules: false,
  experimental: {
    // Limit build workers and libvips threads per image on shared hosting.
    cpus: 1,
    imgOptConcurrency: 1,
  },
  images: {
    qualities: [75, 82, 85, 90, 92],
  },
};

export default nextConfig;
