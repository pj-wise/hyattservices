import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Preview deployments stay out of search results until SITE_INDEXABLE=true is set at launch.
export default function robots(): MetadataRoute.Robots {
  if (process.env.SITE_INDEXABLE !== "true") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` };
}
