import { useLocale, useTranslations } from "next-intl"

import { TrackedAnchor } from "@/components/site/tracked-anchor"
import { buttonVariants } from "@/components/ui/button"
import { localizeHref } from "@/i18n/href"
import { siteConfig } from "@/lib/site-config"
import { talentConfig, talentContactHref } from "@/lib/talent"
import { cn } from "@/lib/utils"

const roleGroups = [
  {
    label: "roles.technical.label",
    items: [
      "roles.technical.items.ai",
      "roles.technical.items.automation",
      "roles.technical.items.data",
      "roles.technical.items.software",
    ],
  },
  {
    label: "roles.business.label",
    items: [
      "roles.business.items.workflow",
      "roles.business.items.peopleOps",
      "roles.business.items.product",
      "roles.business.items.finance",
      "roles.business.items.customer",
      "roles.business.items.risk",
    ],
  },
] as const

const stepKeys = [
  { key: "one", number: "01" },
  { key: "two", number: "02" },
  { key: "three", number: "03" },
] as const

export function TalentPage() {
  const t = useTranslations("talent")
  const locale = useLocale()
  const showSmallPrint =
    talentConfig.privacyHref !== null && siteConfig.privacyUrl === "/privacy"

  return (
    <main id="main-content">
      <section className="section-anchor bg-background" id="top">
        <div className="section-shell pt-12 pb-16 md:pt-16 lg:pt-20 lg:pb-20">
          <p className="side-label">{t("eyebrow")}</p>
          <div className="mt-6 grid gap-x-6 gap-y-8 md:grid-cols-12">
            <h1 className="max-w-[22ch] type-chapter md:col-span-8">
              {t("headline")}
            </h1>
            <p className="max-w-[40ch] text-lg leading-[1.6] text-ink-soft md:col-span-4 md:self-end">
              {t("body")}
            </p>
          </div>
        </div>
      </section>

      <section className="section-anchor bg-canvas" id="roles">
        <div className="section-shell">
          <div className="atlas-section">
            <div className="grid gap-4 md:grid-cols-12 md:gap-6">
              <h2 className="side-label md:col-span-3 md:pt-3">
                {t("rolesHeading")}
              </h2>
              <div className="md:col-span-9">
                <div className="flex flex-col gap-10">
                  {roleGroups.map((group) => (
                    <div key={group.label}>
                      <h3 className="side-label mb-4">
                        {t(group.label)}
                      </h3>
                      <ul>
                        {group.items.map((item) => (
                          <li
                            className="border-t border-line py-4 type-title first:border-t-0 first:pt-0"
                            key={item}
                          >
                            {t(item)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                {talentConfig.showOtherRolesNote ? (
                  <p className="mt-6 max-w-[58ch] text-base leading-[1.6] text-muted-foreground">
                    {t("otherRolesNote")}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-anchor bg-background" id="how">
        <div className="section-shell">
          <div className="atlas-section">
            <div className="grid gap-4 md:grid-cols-12 md:gap-6">
              <h2 className="side-label md:col-span-3 md:pt-3">
                {t("howHeading")}
              </h2>
              <div className="md:col-span-9">
                <ol>
                  {stepKeys.map((step) => (
                    <li
                      className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 border-t border-line py-4 first:border-t-0 first:pt-0"
                      key={step.key}
                    >
                      <span
                        aria-hidden="true"
                        className="pt-0.5 text-sm font-medium text-signal-strong tabular-nums"
                      >
                        {step.number}
                      </span>
                      <p className="type-title">
                        {t(`steps.${step.key}` as const)}
                      </p>
                    </li>
                  ))}
                </ol>

                <div className="mt-10 flex flex-col gap-3 border-t border-ink pt-6 sm:flex-row sm:items-center sm:gap-6">
                  <TrackedAnchor
                    className={cn(
                      buttonVariants({ size: "cta" }),
                      "w-full sm:w-auto"
                    )}
                    eventName="cta_click"
                    eventProperties={{ location: "talent_page" }}
                    href={talentContactHref(t("contactSubject"))}
                  >
                    {t("cta")}
                  </TrackedAnchor>
                  {talentConfig.contactUrlOverride === null ? (
                    <a
                      className={buttonVariants({ size: "text", variant: "link" })}
                      href={`mailto:${talentConfig.contactEmail}`}
                    >
                      {talentConfig.contactEmail}
                    </a>
                  ) : null}
                </div>

                {showSmallPrint ? (
                  <p className="mt-8 operational-label text-muted-foreground">
                    {t.rich("smallPrint", {
                      link: (chunks) => (
                        <a
                          className="underline underline-offset-4"
                          href={localizeHref(talentConfig.privacyHref ?? "", locale)}
                        >
                          {chunks}
                        </a>
                      ),
                    })}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
