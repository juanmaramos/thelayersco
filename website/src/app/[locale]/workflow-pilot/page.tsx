import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"

import { WorkflowLaunchRoute } from "@/components/workflow-launch/workflow-launch-route"
import {
  buildAlternates,
  openGraphLocale,
  pageUrl,
} from "@/i18n/metadata"
import { requireLocale } from "@/i18n/server"
import { siteConfig } from "@/lib/site-config"

type WorkflowPilotProps = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({
  params,
}: WorkflowPilotProps): Promise<Metadata> {
  const locale = requireLocale((await params).locale)
  const t = await getTranslations({ locale, namespace: "metadata.pilot" })
  const title = t("title")
  const description = t("description")
  const path = "/workflow-pilot"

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
      ...openGraphLocale(locale),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  }
}

export default async function WorkflowPilot({ params }: WorkflowPilotProps) {
  const { locale: localeParam } = await params
  requireLocale(localeParam)

  return <WorkflowLaunchRoute />
}
