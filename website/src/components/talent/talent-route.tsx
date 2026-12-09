import { useTranslations } from "next-intl"

import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { TalentPage } from "@/components/talent/talent-page"
import { siteConfig } from "@/lib/site-config"

export function TalentRoute() {
  const t = useTranslations("footer")
  const tCommon = useTranslations("common")
  const tTalent = useTranslations("talent")

  return (
    <>
      <a
        className="fixed top-3 left-3 z-50 -translate-y-20 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-transform focus:translate-y-0"
        href="#main-content"
      >
        {tCommon("skipToContent")}
      </a>
      <SiteHeader
        companyName={siteConfig.companyName}
        ctaHref="#enquiry"
        ctaLabel={tTalent("cta")}
      />
      <TalentPage />
      <SiteFooter
        companyName={siteConfig.companyName}
        contactEmail={null}
        navigationLinks={[
          { label: t("home"), href: "/" },
          { label: t("faq"), href: "/#faq" },
        ]}
        privacyUrl={siteConfig.privacyUrl}
        termsUrl={siteConfig.termsUrl}
      />
    </>
  )
}
