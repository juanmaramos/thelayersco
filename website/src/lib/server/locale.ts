import { createTranslator } from "next-intl"

import { defaultLocale, isEnabledLocale, type Locale } from "@/i18n/config"
import { stripLocalePrefix } from "@/i18n/href"
import { catalogs } from "@/i18n/messages"

/**
 * Locale of an API request. The forms send their page language in the body;
 * the Referer path is the fallback (used before the body is read). A locale
 * this deployment does not serve falls back to English.
 */
export function resolveRequestLocale(
  request: Request,
  bodyLocale?: unknown
): Locale {
  if (typeof bodyLocale === "string" && isEnabledLocale(bodyLocale)) {
    return bodyLocale
  }

  const referer = request.headers.get("referer")

  if (referer) {
    try {
      const { pathname } = new URL(referer)
      const firstSegment = pathname.split("/")[1]

      if (
        isEnabledLocale(firstSegment) &&
        stripLocalePrefix(pathname, [firstSegment]) !== pathname
      ) {
        return firstSegment
      }
    } catch {
      // An unparseable Referer is treated as absent.
    }
  }

  return defaultLocale
}

export function getApiTranslator(locale: Locale) {
  return createTranslator({
    locale,
    messages: catalogs[locale],
    namespace: "api",
  })
}

export function getEstimateEmailTranslator(locale: Locale) {
  return createTranslator({
    locale,
    messages: catalogs[locale],
    namespace: "emails.estimate",
  })
}

export function getCalculatorTranslator(locale: Locale) {
  return createTranslator({
    locale,
    messages: catalogs[locale],
    namespace: "calculator",
  })
}
