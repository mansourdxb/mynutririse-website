import type { MetadataRoute } from "next";

// Static in both builds; required for the Cloudflare static export.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://www.mynutririse.com/sitemap.xml",
  };
}
