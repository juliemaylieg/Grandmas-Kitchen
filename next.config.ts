import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The soap shop page became the Grandma's Corner café.
      { source: "/phu-quoc-soap", destination: "/grandmas-corner", permanent: true },
    ];
  },
};

export default nextConfig;
