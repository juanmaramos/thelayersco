import { useTranslations } from "next-intl"

import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import {
  VersionTwoPage,
  type VersionTwoHeroBackground,
} from "@/components/version-two/version-two-page"
import { siteConfig } from "@/lib/site-config"

type VersionTwoRouteProps = {
  heroBackground?: VersionTwoHeroBackground
}

export function VersionTwoRoute({
  heroBackground = "colorflow",
}: VersionTwoRouteProps) {
  const t = useTranslations("footer")
  const tCommon = useTranslations("common")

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
      />
      <VersionTwoPage
        contactEmail={siteConfig.contactEmail}
        estimateEndpoint={siteConfig.estimateEndpoint}
        formEndpoint={siteConfig.formEndpoint}
        heroBackground={heroBackground}
        schedulingUrl={siteConfig.schedulingUrl}
      />
      <SiteFooter
        companyName={siteConfig.companyName}
        contactEmail={siteConfig.contactEmail}
        navigationLinks={[
          { label: t("workflowPilot"), href: "/workflow-pilot" },
          { label: t("faq"), href: "/#faq" },
        ]}
        privacyUrl={siteConfig.privacyUrl}
        termsUrl={siteConfig.termsUrl}
      />
    </>
  )
}
