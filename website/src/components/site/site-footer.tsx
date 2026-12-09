import { useLocale, useTranslations } from "next-intl"

import { LanguageSwitcher } from "@/components/site/language-switcher"
import { LayersMark } from "@/components/site/layers-mark"
import { enabledLocales } from "@/i18n/config"
import { localizeHref } from "@/i18n/href"

type SiteFooterProps = {
  companyName: string
  contactEmail: string | null
  navigationLinks?: ReadonlyArray<{ href: string; label: string }>
  privacyUrl: string | null
  termsUrl: string | null
}

export function SiteFooter({
  companyName,
  contactEmail,
  navigationLinks = [],
  privacyUrl,
  termsUrl,
}: SiteFooterProps) {
  const t = useTranslations("footer")
  const locale = useLocale()
  const hasLinks = Boolean(
    navigationLinks.length > 0 || contactEmail || privacyUrl || termsUrl
  )
  const linkClassName =
    "-mx-2 inline-flex min-h-11 min-w-11 items-center px-2 hover:text-on-ink"
  // The default internal legal routes follow the page language; a configured
  // external URL is used as given.
  const legalHref = (url: string, internalPath: string) =>
    url === internalPath ? localizeHref(url, locale) : url
  const currentYear = new Date().getFullYear()

  return (
    <footer
      className="border-t border-ink-line bg-ink text-on-ink"
      data-theme="ink"
    >
      <div className="section-shell flex flex-col gap-8 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex max-w-xl flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <LayersMark className="size-7 shrink-0" variant="negative" />
            <p className="text-base font-semibold">{companyName}</p>
          </div>
          <p className="text-sm leading-6 text-on-ink-muted">
            {t("description")}
          </p>
          <p className="text-xs leading-5 text-on-ink-muted">{t("location")}</p>
        </div>

        <div className="flex flex-col gap-4 sm:items-end">
          {hasLinks ? (
            <nav aria-label={t("navigation")}>
              <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-on-ink-muted">
                {navigationLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      className={linkClassName}
                      href={localizeHref(link.href, locale)}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    className={linkClassName}
                    href={localizeHref("/talent", locale)}
                  >
                    {t("talentLink")}
                  </a>
                </li>
                {contactEmail ? (
                  <li>
                    <a
                      className={linkClassName}
                      href={`mailto:${contactEmail}`}
                    >
                      {contactEmail}
                    </a>
                  </li>
                ) : null}
                {privacyUrl ? (
                  <li>
                    <a
                      className={linkClassName}
                      href={legalHref(privacyUrl, "/privacy")}
                    >
                      {t("privacy")}
                    </a>
                  </li>
                ) : null}
                {termsUrl ? (
                  <li>
                    <a
                      className={linkClassName}
                      href={legalHref(termsUrl, "/terms")}
                    >
                      {t("terms")}
                    </a>
                  </li>
                ) : null}
                {enabledLocales.length > 1 ? (
                  <li>
                    <LanguageSwitcher linkClassName={linkClassName} />
                  </li>
                ) : null}
              </ul>
            </nav>
          ) : null}
          <p className="text-xs text-on-ink-muted">
            {t("copyright", { year: currentYear })}
          </p>
        </div>
      </div>
    </footer>
  )
}
