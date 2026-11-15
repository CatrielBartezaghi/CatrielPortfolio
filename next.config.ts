import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return [
      ...['es', 'en'].map((lang) => ({
        source: `/${lang}/work/engineering-factory`,
        destination: `/${lang}/how-i-work/factory`,
        permanent: true,
      })),
      {
        source: '/',
        destination: '/en',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
