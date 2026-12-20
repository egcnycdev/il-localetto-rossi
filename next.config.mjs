/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Owner pitch: a static page kept in public/pitch, served at /pitch.
  async rewrites() {
    return [{ source: "/pitch", destination: "/pitch/index.html" }];
  },
  async headers() {
    return [{ source: "/pitch/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }, { source: "/pitch", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;
