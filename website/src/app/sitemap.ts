import type { MetadataRoute } from "next"

import { enabledLocales } from "@/i18n/config"
import { buildLanguageAlternates, localizedUrl } from "@/i18n/href"
import { siteConfig } from "@/lib/site-config"
import { talentConfig } from "@/lib/talent"

type PageEntry = {
  changeFrequency: "monthly" | "yearly"
  path: string
  priority: number
  // Translated pages are listed once per language with hreflang alternates.
  // Legal pages are English-only and canonical to the English URL.
  translated: boolean
}

const talentPage: PageEntry = {
  path: "/talent",
  changeFrequency: "monthly",
  priority: 0.5,
  translated: true,
}

const pages: PageEntry[] = [
  { path: "/", changeFrequency: "monthly", priority: 1, translated: true },
  {
    path: "/workflow-pilot",
    changeFrequency: "monthly",
    priority: 0.8,
    translated: true,
  },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.2, translated: false },
  { path: "/terms", changeFrequency: "yearly", priority: 0.2, translated: false },
  // Listed only once the page is cleared for search (talentConfig.indexable).
  ...(talentConfig.indexable ? [talentPage] : []),
]

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.releaseReady || !siteConfig.canonicalUrl) {
    return []
  }

  const baseUrl = siteConfig.canonicalUrl

  return pages.flatMap(({ path, changeFrequency, priority, translated }) => {
    const locales = translated ? enabledLocales : (["en"] as const)
    const languages = translated
      ? buildLanguageAlternates(baseUrl, path, enabledLocales)
      : undefined

    return locales.map((locale) => ({
      url: localizedUrl(baseUrl, path, locale),
      changeFrequency,
      priority,
      ...(languages ? { alternates: { languages } } : {}),
    }))
  })
}
