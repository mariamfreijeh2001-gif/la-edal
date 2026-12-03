import type { NextConfig } from "next";

/** Remote image hosts allowed for product photography: Supabase storage plus NEXT_PUBLIC_IMAGE_HOSTS (comma-separated). */
const remoteHosts = [
  ...(process.env.NEXT_PUBLIC_IMAGE_HOSTS ?? "").split(",").map((h) => h.trim()).filter(Boolean),
  ...(process.env.NEXT_PUBLIC_SUPABASE_URL ? [new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname] : []),
];

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self'",
  `connect-src 'self'${process.env.NEXT_PUBLIC_SUPABASE_URL ? ` ${process.env.NEXT_PUBLIC_SUPABASE_URL}` : ""}`,
  "worker-src 'self' blob:",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const nextConfig: NextConfig = {
  /** Product photographs are uploaded through a server action; the default 1 MB body limit is far below a camera file. */
  experimental: { serverActions: { bodySizeLimit: "20mb" } },
  /** The packaging page was folded into the story page (2 December 2026); old links land on its box chapter. */
  async redirects() {
    return [{ source: "/:locale(en|ar)/experience", destination: "/:locale/about#box", permanent: true }];
  },
  poweredByHeader: false,
  images: {
    // Responsive variants are generated at build time (scripts/optimise-images.mjs) and served as static files:
    // no runtime encoding, and no in-flight dedupe that a dropped client can wedge.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [390, 640, 768, 1024, 1280, 1536, 1920],
    imageSizes: [256, 384],
    remotePatterns: remoteHosts.map((hostname) => ({ protocol: "https" as const, hostname })),
  },
  headers: async () => [
    {
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        { key: "Content-Security-Policy", value: csp },
      ],
    },
  ],
};

export default nextConfig;
