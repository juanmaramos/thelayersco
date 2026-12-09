import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"

import { TalentRoute } from "@/components/talent/talent-route"
import {
  buildAlternates,
  openGraphLocale,
  pageUrl,
  socialImages,
} from "@/i18n/metadata"
import { requireLocale } from "@/i18n/server"
import { siteConfig } from "@/lib/site-config"
import { talentConfig } from "@/lib/talent"

type TalentProps = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({
  params,
}: TalentProps): Promise<Metadata> {
  const locale = requireLocale((await params).locale)
  const t = await getTranslations({ locale, namespace: "talent" })
  const title = `${t("headline").replace(/\.$/, "")} | ${siteConfig.companyName}`
  const description = t("body")
  const path = "/talent"

  return {
    title,
    description,
    alternates: buildAlternates(siteConfig.canonicalUrl, path, locale),
    openGraph: {
      title,
      description,
      siteName: siteConfig.companyName,
      type: "website",
      url: pageUrl(siteConfig.canonicalUrl, path, locale),
      images: socialImages("openGraph", locale),
      ...openGraphLocale(locale),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: socialImages("twitter", locale),
    },
    // Out of search until Juan approves; links on the page are still followed.
    ...(talentConfig.indexable ? {} : { robots: { index: false, follow: true } }),
  }
}

export default async function Talent({ params }: TalentProps) {
  requireLocale((await params).locale)

  return <TalentRoute />
}
