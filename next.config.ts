import type { NextConfig } from "next";

// STATIC_EXPORT=1 builds the Cloudflare version: a plain static export with
// pre-generated image sizes (see scripts/cloudflare/). Without it the build is
// exactly the current Vercel one.
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = staticExport
  ? {
      output: "export",
      images: {
        loader: "custom",
        loaderFile: "./src/lib/static-image-loader.ts",
        // Every width listed here is pre-generated for every image, so keep the
        // list short. 1290 is the native width of the app screenshots.
        deviceSizes: [640, 828, 1080, 1290],
        imageSizes: [64, 128, 256, 384],
      },
    }
  : {
      images: {
        formats: ["image/avif", "image/webp"],
      },
      // Embeddable calculators may be framed by any site and are not indexed.
      // Only /embed/* is affected; the rest of the site keeps its framing rules.
      async headers() {
        return [
          {
            source: "/embed/:path*",
            headers: [
              { key: "Content-Security-Policy", value: "frame-ancestors *" },
              { key: "X-Robots-Tag", value: "noindex, follow" },
            ],
          },
        ];
      },
    };

export default nextConfig;
