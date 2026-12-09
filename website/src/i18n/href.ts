import { defaultLocale, type Locale } from "./config"

const hasScheme = /^[a-z][a-z0-9+.-]*:/i

/**
 * Prefix an internal path with the locale. English (the default) stays
 * unprefixed. Hashes, queries, external URLs, mailto: links and bare
 * fragments pass through unchanged.
 */
export function localizeHref(href: string, locale: Locale): string {
  if (
    locale === defaultLocale ||
    !href.startsWith("/") ||
    href.startsWith("//") ||
    hasScheme.test(href)
  ) {
    return href
  }

  const suffixStart = href.search(/[?#]/)
  const path = suffixStart === -1 ? href : href.slice(0, suffixStart)
  const suffix = suffixStart === -1 ? "" : href.slice(suffixStart)
  const prefixed = path === "/" ? `/${locale}` : `/${locale}${path}`

  return `${prefixed}${suffix}`
}

/** Remove a leading /es (or any non-default locale) prefix from a path. */
export function stripLocalePrefix(
  pathname: string,
  locales: ReadonlyArray<Locale>
): string {
  for (const locale of locales) {
    if (locale === defaultLocale) {
      continue
    }

    if (pathname === `/${locale}`) {
      return "/"
    }

    if (pathname.startsWith(`/${locale}/`)) {
      return pathname.slice(locale.length + 1)
    }
  }

  return pathname
}

/** Absolute URL of `path` (an unprefixed internal path) in `locale`. */
export function localizedUrl(
  baseUrl: string,
  path: string,
  locale: Locale
): string {
  return new URL(localizeHref(path, locale), baseUrl).toString()
}

/**
 * hreflang alternates for `path`. Returns undefined when only one locale is
 * served, because a single-language site has nothing to alternate.
 */
export function buildLanguageAlternates(
  baseUrl: string,
  path: string,
  locales: ReadonlyArray<Locale>
): Record<string, string> | undefined {
  if (locales.length < 2) {
    return undefined
  }

  return {
    ...Object.fromEntries(
      locales.map((locale) => [locale, localizedUrl(baseUrl, path, locale)])
    ),
    "x-default": localizedUrl(baseUrl, path, defaultLocale),
  }
}
