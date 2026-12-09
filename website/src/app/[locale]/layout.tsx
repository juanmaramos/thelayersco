import type { Metadata } from "next"
import { hasLocale, NextIntlClientProvider } from "next-intl"
import { getTranslations, setRequestLocale } from "next-intl/server"
import Script from "next/script"
import { notFound } from "next/navigation"

import { routing } from "@/i18n/routing"
import {
  buildAlternates,
  openGraphLocale,
  pageUrl,
  socialImages,
} from "@/i18n/metadata"
import { siteConfig } from "@/lib/site-config"

import "../globals.css"

type LocaleLayoutProps = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: Omit<LocaleLayoutProps, "children">): Promise<Metadata> {
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) {
    return {}
  }

  const t = await getTranslations({ locale, namespace: "metadata.home" })
  const title = t("title", { company: siteConfig.companyName })
  const description = t("description")

  return {
    metadataBase: new URL(siteConfig.metadataBaseUrl),
    title,
    description,
    alternates: buildAlternates(siteConfig.canonicalUrl, "/", locale),
    openGraph: {
      title,
      description,
      siteName: siteConfig.companyName,
      type: "website",
      url: pageUrl(siteConfig.canonicalUrl, "/", locale),
      images: socialImages("openGraph", locale),
      ...openGraphLocale(locale),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: socialImages("twitter", locale),
    },
    robots: siteConfig.releaseReady
      ? { index: true, follow: true }
      : { index: false, follow: false },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<LocaleLayoutProps>) {
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  setRequestLocale(locale)

  return (
    <html lang={locale} className="h-full font-sans antialiased">
      <body className="flex min-h-full flex-col">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
        {siteConfig.analyticsReady &&
        siteConfig.analyticsHost &&
        siteConfig.analyticsWebsiteId ? (
          <Script
            data-domains={new URL(siteConfig.metadataBaseUrl).hostname}
            data-exclude-hash="true"
            data-website-id={siteConfig.analyticsWebsiteId}
            src={new URL("/script.js", siteConfig.analyticsHost).toString()}
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  )
}
