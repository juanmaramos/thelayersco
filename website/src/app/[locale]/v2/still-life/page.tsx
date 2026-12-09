import type { Metadata } from "next"

import { requireLocale } from "@/i18n/server"
import { VersionTwoRoute } from "@/components/version-two/version-two-route"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: `${siteConfig.companyName} — Archived still-life comparison`,
  description: "Archived visual comparison route for the stale still-life direction.",
  robots: {
    index: false,
    follow: false,
  },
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
