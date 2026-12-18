import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

// Headers that do not depend on the per-request nonce. The Content-Security-Policy is set in src/proxy.ts.
const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // An explainer page needs no device access.
  { key: "Permissions-Policy", value: "camera=(), geolocation=(), microphone=(), payment=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  ...(isProd ? [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" }] : []),
];

// The team's test link on GitHub Pages is built as ready-made files in a subfolder (see src/lib/test-link.ts).
const testLinkBase = process.env.PAGES_BASE_PATH;

const serverConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // 90 keeps the small text in the app screens on the products page sharp.
  images: { qualities: [75, 90] },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // The products page is now the home page; old links (including /products#problems) land on it.
  async redirects() {
    return [{ source: "/products", destination: "/", permanent: true }];
  },
};

// GitHub Pages has no server: no custom headers, redirects or image resizing.
const testLinkConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  basePath: testLinkBase,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default testLinkBase ? testLinkConfig : serverConfig;
