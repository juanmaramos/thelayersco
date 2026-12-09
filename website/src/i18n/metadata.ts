import type { Metadata } from "next"

import { enabledLocales, openGraphLocales, type Locale } from "./config"
import { buildLanguageAlternates, localizedUrl } from "./href"
import { catalogs } from "./messages"

/**
 * Canonical URL plus hreflang alternates for an unprefixed internal `path`.
 * `baseUrl` is the absolute site origin; without it nothing is emitted, which
 * matches the English-only behaviour before localization.
 */
export function buildAlternates(
  baseUrl: string | null,
  path: string,
  locale: Locale
): Metadata["alternates"] {
  if (!baseUrl) {
    return undefined
  }

  return {
    canonical: localizedUrl(baseUrl, path, locale),
    languages: buildLanguageAlternates(baseUrl, path, enabledLocales),
  }
}

/** Absolute page URL used for og:url, or undefined when no base is known. */
export function pageUrl(
  baseUrl: string | null,
  path: string,
  locale: Locale
): string | undefined {
  return baseUrl ? localizedUrl(baseUrl, path, locale) : undefined
}

/** og:locale is only added for non-English pages so English output is unchanged. */
export function openGraphLocale(locale: Locale): { locale?: string } {
  return locale === "en" ? {} : { locale: openGraphLocales[locale] }
}

/**
 * The English social images are file-based routes at the app root
 * (/opengraph-image, /twitter-image). Pages under [locale] define their own
 * openGraph/twitter fields, which replace the inherited file images, so the
 * images are named explicitly. Other languages get an image with translated
 * text from /social-image/<locale>.
 */
export function socialImages(kind: "openGraph" | "twitter", locale: Locale) {
  const url =
    locale === "en"
      ? kind === "openGraph"
        ? "/opengraph-image"
        : "/twitter-image"
      : `/social-image/${locale}`

  return [
    {
      url,
      width: 1200,
      height: 630,
      alt: catalogs[locale].social.alt,
      type: "image/png",
    },
  ]
}
