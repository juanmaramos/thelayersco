import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"

import { requireLocale } from "@/i18n/server"
import { VersionTwoRoute } from "@/components/version-two/version-two-route"
import { siteConfig } from "@/lib/site-config"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const locale = requireLocale((await params).locale)
  const t = await getTranslations({ locale, namespace: "metadata.stillLife" })

  return {
    title: t("title", { company: siteConfig.companyName }),
    description: t("description"),
    robots: {
      index: false,
      follow: false,
    },
  }
}

export default async function VersionTwoStillLife({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale: localeParam } = await params
  requireLocale(localeParam)

  return <VersionTwoRoute heroBackground="still-life" />
}
