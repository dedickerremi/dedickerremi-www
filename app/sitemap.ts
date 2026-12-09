import { Settings } from "@/settings"
import { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(Settings.homePaths).map((path) => ({
    url: `${Settings.siteUrl}${path}`,
  }))
}
