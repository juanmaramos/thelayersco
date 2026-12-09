"use client"

import { useLocale, useTranslations } from "next-intl"

import { enabledLocales, type Locale } from "@/i18n/config"
import { localizeHref } from "@/i18n/href"
import { usePathname } from "@/i18n/navigation"
import { cn } from "@/lib/utils"

/**
 * Plain text language links for the footer. The URL is the only language
 * state: no cookie, no redirect, no detection. Renders nothing unless more
 * than one language is enabled.
 */
export function LanguageSwitcher({ linkClassName }: { linkClassName: string }) {
  const t = useTranslations("languages")
  const label = useTranslations("footer")("language")
  const locale = useLocale()
  const pathname = usePathname()

  if (enabledLocales.length < 2) {
    return null
  }

  return (
    <div className="flex items-center gap-x-4" role="group" aria-label={label}>
      {enabledLocales.map((option: Locale) => (
        <a
          aria-current={option === locale ? "true" : undefined}
          aria-label={t(`${option}.name`)}
          className={cn(linkClassName, option === locale && "text-on-ink")}
          href={localizeHref(pathname, option)}
          hrefLang={option}
          key={option}
          lang={option}
        >
          {t(`${option}.short`)}
        </a>
      ))}
    </div>
  )
}
