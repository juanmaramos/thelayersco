export const supportedLocales = ["en", "es"] as const

export type Locale = (typeof supportedLocales)[number]

export const defaultLocale: Locale = "en"

/**
 * Spanish ships behind NEXT_PUBLIC_ENABLE_ES. The flag is read at build time
 * (NEXT_PUBLIC_ values are inlined), so changing it needs a new deployment.
 * Only "1" and "true" (any case, surrounding space ignored) turn it on.
 */
export function isSpanishEnabled(flag: string | undefined): boolean {
  const value = flag?.trim().toLowerCase()
  return value === "1" || value === "true"
}

export function resolveEnabledLocales(flag: string | undefined): Locale[] {
  return isSpanishEnabled(flag) ? ["en", "es"] : ["en"]
}

export const enabledLocales = resolveEnabledLocales(
  process.env.NEXT_PUBLIC_ENABLE_ES
)

export function isLocale(value: string | undefined | null): value is Locale {
  return supportedLocales.includes(value as Locale)
}

/** True when `value` is a locale this deployment actually serves. */
export function isEnabledLocale(value: string | undefined | null): value is Locale {
  return enabledLocales.includes(value as Locale)
}

/** BCP 47 tag used for number formatting and Open Graph. */
export const formattingTags: Record<Locale, string> = {
  en: "en",
  es: "es-ES",
}

export const openGraphLocales: Record<Locale, string> = {
  en: "en_US",
  es: "es_ES",
}
