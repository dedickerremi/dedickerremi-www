import { Settings } from "@/settings"
import { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${Settings.siteUrl}/sitemap.xml`,
  }
}
