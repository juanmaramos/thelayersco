import { hasLocale } from "next-intl"
import { setRequestLocale } from "next-intl/server"
import { notFound } from "next/navigation"

import type { Locale } from "./config"
import { routing } from "./routing"

/**
 * Validate the `[locale]` route param. Anything this deployment does not
 * serve (for example /es while Spanish is switched off) is a 404. Also pins
 * the request locale so the page can be statically rendered.
 */
export function requireLocale(locale: string): Locale {
  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  setRequestLocale(locale)
  return locale
}
