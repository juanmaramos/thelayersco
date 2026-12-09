import { useTranslations } from "next-intl"

import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { WorkflowLaunchPage } from "@/components/workflow-launch/workflow-launch-page"
import { siteConfig } from "@/lib/site-config"

export function WorkflowLaunchRoute() {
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
      <WorkflowLaunchPage
        contactEmail={siteConfig.contactEmail}
        formEndpoint={siteConfig.formEndpoint}
        schedulingUrl={siteConfig.schedulingUrl}
      />
      <SiteFooter
        companyName={siteConfig.companyName}
        contactEmail={siteConfig.contactEmail}
        navigationLinks={[
          { label: t("home"), href: "/" },
          { label: t("faq"), href: "/workflow-pilot#faq" },
        ]}
        privacyUrl={siteConfig.privacyUrl}
        termsUrl={siteConfig.termsUrl}
      />
    </>
  )
}
