import { useTranslations } from "next-intl"

import { WorkflowOpportunityCalculator } from "@/components/calculator/workflow-opportunity-calculator"
import { WorkflowForm } from "@/components/forms/workflow-form"
import { DitherPrint } from "@/components/illustrations/prints/dither-print"
import { PlatformLogoStrip } from "@/components/site/platform-logo-strip"
import { TrackedAnchor } from "@/components/site/tracked-anchor"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Approved team-experience line (LayerOS decision, 3 December 2026). Not on the
// live site; switching it on is Juanma's call. Copy lives in home.teamProof.
const SHOW_TEAM_PROOF_LINE = false

const outcomeKeys = ["lessWaiting", "judgment", "room", "effort"] as const

const deliverableKeys = ["method", "roles", "beforeAfter", "team"] as const

const patternKeys = [
  "intake",
  "data",
  "documents",
  "production",
  "reporting",
] as const

const engagementSteps = [
  { key: "measure", number: "01" },
  { key: "production", number: "02" },
  { key: "holdsUp", number: "03" },
] as const

const buildOptions = [
  { key: "skill", number: "01" },
  { key: "plugin", number: "02" },
  { key: "application", number: "03" },
] as const

const faqKeys = [
  "aiWorkflow",
  "firstWorkflow",
  "platforms",
  "humanControl",
  "proof",
  "beforeProduction",
  "itSecurity",
] as const

export type VersionTwoHeroBackground = "solid" | "still-life" | "colorflow"

type VersionTwoPageProps = {
  contactEmail: string | null
  estimateEndpoint: string | null
  formEndpoint: string | null
  heroBackground?: VersionTwoHeroBackground
  schedulingUrl: string | null
}

function SectionHead({
  label,
  lead,
  title,
}: {
  label: string
  lead?: string
  title: string
}) {
  return (
    <div className="grid gap-4 md:grid-cols-12 md:gap-6">
      <p className="side-label md:col-span-3 md:pt-3">{label}</p>
      <div className="md:col-span-9">
        <h2 className="max-w-[21ch] type-chapter">{title}</h2>
        {lead ? (
          <p className="mt-6 max-w-[56ch] text-lg leading-[1.6] text-ink-soft">
            {lead}
          </p>
        ) : null}
      </div>
    </div>
  )
}

export function VersionTwoPage({
  contactEmail,
  estimateEndpoint,
  formEndpoint,
  schedulingUrl,
}: VersionTwoPageProps) {
  const t = useTranslations("home")

  return (
    <main id="main-content">
      <section className="section-anchor" id="top">
        <div className="plate overflow-hidden" data-theme="ink">
          <DitherPrint
            className="print-develop hero-print-wide absolute bottom-0 hidden lg:block"
            eager
            name="casework"
          />
          <DitherPrint
            className="print-develop absolute right-0 bottom-0 hidden md:block lg:hidden"
            eager
            name="casework-mid"
          />
          <div className="flex justify-end overflow-hidden md:hidden">
            <DitherPrint
              className="print-develop shrink-0"
              eager
              name="casework-narrow"
            />
          </div>
          <div className="section-shell relative flex flex-col justify-end pt-4 pb-12 md:pt-16 lg:min-h-[47.5rem] lg:pt-20 lg:pb-[4.5rem]">
            <h1 className="max-w-[11ch] type-display">
              {t("hero.title")}
            </h1>
            <p className="mt-8 max-w-[44ch] text-lg leading-[1.6] text-on-ink-muted">
              {t.rich("hero.lead", {
                strong: (chunks) => (
                  <span className="font-semibold text-on-ink">{chunks}</span>
                ),
              })}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <TrackedAnchor
                className={cn(
                  buttonVariants({ size: "cta", variant: "inverse" })
                )}
                eventName="cta_click"
                eventProperties={{ location: "hero" }}
                href="#discuss"
              >
                {t("hero.ctaPrimary")}
              </TrackedAnchor>
              <TrackedAnchor
                className={cn(
                  buttonVariants({ size: "text", variant: "link" }),
                  "text-on-ink decoration-on-ink/50 hover:decoration-on-ink focus-visible:ring-on-ink focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                )}
                eventName="cta_click"
                eventProperties={{ location: "hero_secondary" }}
                href="#deliverable"
              >
                {t("hero.ctaSecondary")}
              </TrackedAnchor>
            </div>
          </div>
        </div>

        <div className="section-shell pb-20 lg:pb-28">
          <dl className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-0">
            {outcomeKeys.map((key) => (
              <div
                className="border-t border-ink pt-4 pb-8 lg:border-t-0 lg:border-l lg:pt-5 lg:pr-6 lg:pb-10 lg:pl-5 lg:first:border-l-0 lg:first:pl-0"
                key={key}
              >
                <dt className="type-title">{t(`outcomes.${key}.name` as const)}</dt>
                <dd className="mt-1.5 text-[0.9375rem] leading-[1.6] text-muted-foreground">
                  {t(`outcomes.${key}.description` as const)}
                </dd>
              </div>
            ))}
          </dl>

          {SHOW_TEAM_PROOF_LINE ? (
            <p className="mt-14 max-w-[62ch] border-t border-line pt-8 text-lg leading-[1.6] text-ink-soft">
              {t("teamProof")}
            </p>
          ) : null}
        </div>
      </section>

      <section className="section-anchor" id="layers-fit">
        <div className="section-shell">
          <div className="atlas-section">
            <SectionHead
              label={t("fit.label")}
              title={t("fit.title")}
            />
            <div className="mt-12 grid md:grid-cols-12 md:gap-6 lg:mt-16">
              <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 md:col-span-9 md:col-start-4 md:grid-cols-3">
                <li className="border-t border-line-strong pt-5">
                  <h3 className="type-title">{t("fit.redesign.title")}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-[1.6] text-muted-foreground">
                    {t("fit.redesign.description")}
                  </p>
                </li>
                <li className="border-t border-line-strong pt-5">
                  <h3 className="type-title">{t("fit.platform.title")}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-[1.6] text-muted-foreground">
                    {t("fit.platform.description")}
                  </p>
                </li>
                <li className="border-t border-line-strong pt-5">
                  <h3 className="type-title">{t("fit.connect.title")}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-[1.6] text-muted-foreground">
                    {t("fit.connect.description")}
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-anchor bg-canvas" id="problem">
        <div className="section-shell">
          <div className="atlas-section">
            <SectionHead
              label={t("problem.label")}
              lead={t("problem.lead")}
              title={t("problem.title")}
            />
            <div className="mt-12 grid md:grid-cols-12 md:gap-6 lg:mt-16">
              <ul className="md:col-span-9 md:col-start-4">
                <li className="grid gap-2 border-t border-line py-6 md:grid-cols-9 md:gap-6">
                  <h3 className="type-title md:col-span-3">{t("problem.follow.title")}</h3>
                  <p className="max-w-[58ch] text-base leading-[1.6] text-muted-foreground md:col-span-6">
                    {t("problem.follow.description")}
                  </p>
                </li>
                <li className="grid gap-2 border-t border-line py-6 md:grid-cols-9 md:gap-6">
                  <h3 className="type-title md:col-span-3">{t("problem.difficult.title")}</h3>
                  <p className="max-w-[58ch] text-base leading-[1.6] text-muted-foreground md:col-span-6">
                    {t("problem.difficult.description")}
                  </p>
                </li>
                <li className="grid gap-2 border-t border-line py-6 md:grid-cols-9 md:gap-6">
                  <h3 className="type-title md:col-span-3">{t("problem.carry.title")}</h3>
                  <p className="max-w-[58ch] text-base leading-[1.6] text-muted-foreground md:col-span-6">
                    {t("problem.carry.description")}
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-anchor" id="deliverable">
        <div className="section-shell">
          <div className="atlas-section">
            <SectionHead
              label={t("deliverable.label")}
              lead={t("deliverable.lead")}
              title={t("deliverable.title")}
            />
            <div className="mt-12 grid gap-12 md:grid-cols-12 md:gap-6 lg:mt-16">
              <div className="min-w-0 md:col-span-5 md:self-start">
                <div className="flex aspect-[480/560] max-w-[30rem] items-center justify-center overflow-hidden bg-ink">
                  <DitherPrint className="shrink-0" name="handover" />
                </div>
              </div>
              <ul className="md:col-span-7 md:pl-6">
                {deliverableKeys.map((key) => (
                  <li
                    className="border-t border-line py-6 first:border-ink"
                    key={key}
                  >
                    <h3 className="max-w-[34ch] type-title">
                      {t(`deliverable.${key}.name` as const)}
                    </h3>
                    <p className="mt-2 max-w-[56ch] text-base leading-[1.6] text-muted-foreground">
                      {t(`deliverable.${key}.description` as const)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-anchor bg-canvas" id="patterns">
        <div className="section-shell">
          <div className="atlas-section">
            <SectionHead
              label={t("patterns.label")}
              lead={t("patterns.lead")}
              title={t("patterns.title")}
            />
            <div className="mt-12 grid md:grid-cols-12 md:gap-6 lg:mt-16">
              <div className="md:col-span-9 md:col-start-4">
                <ul>
                  {patternKeys.map((key) => (
                    <li
                      className="grid gap-2 border-t border-line py-6 md:grid-cols-9 md:gap-6"
                      key={key}
                    >
                      <h3 className="type-title md:col-span-3">
                        {t(`patterns.${key}.name` as const)}
                      </h3>
                      <p className="max-w-[58ch] text-base leading-[1.6] text-muted-foreground md:col-span-6">
                        {t(`patterns.${key}.description` as const)}
                      </p>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-ink pt-6 text-base leading-[1.6] text-ink-soft">
                  {t("patterns.closing")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-anchor" id="approach">
        <div className="section-shell">
          <div className="atlas-section">
            <SectionHead
              label={t("approach.label")}
              lead={t("approach.lead")}
              title={t("approach.title")}
            />
            <div className="mt-12 grid md:grid-cols-12 md:gap-6 lg:mt-16">
              <ol className="md:col-span-9 md:col-start-4">
                {engagementSteps.map((step) => (
                  <li
                    className="grid gap-y-4 border-t border-line py-7 first:border-ink md:grid-cols-9 md:gap-x-6"
                    key={step.number}
                  >
                    <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 md:col-span-5">
                      <span className="pt-0.5 text-sm font-medium text-signal-strong tabular-nums">
                        {step.number}
                      </span>
                      <div>
                        <h3 className="type-title">
                          {t(`approach.${step.key}.title` as const)}
                        </h3>
                        <p className="mt-2 max-w-[54ch] text-base leading-[1.6] text-muted-foreground">
                          {t(`approach.${step.key}.description` as const)}
                        </p>
                      </div>
                    </div>
                    <p className="pl-14 text-lg leading-[1.3] font-medium tracking-[-0.015em] text-ink md:col-span-4 md:border-l md:border-line md:pl-6 md:text-[1.375rem] md:leading-[1.25] md:tracking-[-0.02em]">
                      {t(`approach.${step.key}.decision` as const)}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="section-anchor plate" data-theme="ink" id="build-options">
        <div className="section-shell py-16 lg:py-24">
          <div>
            <div className="grid gap-x-6 gap-y-8 md:grid-cols-12">
              <div className="md:col-span-7 md:pr-8">
                <p className="side-label text-on-ink-muted">{t("pilot.label")}</p>
                <h2 className="mt-5 max-w-[17ch] type-chapter">
                  {t("pilot.title")}
                </h2>
                <p className="mt-6 max-w-[50ch] text-base leading-[1.6] text-on-ink-muted">
                  {t("pilot.body")}
                </p>
              </div>
              <p className="border-t border-on-ink pt-5 text-[clamp(1.375rem,2.3vw,2rem)] leading-[1.2] font-medium tracking-[-0.02em] text-on-ink md:col-span-5 md:col-start-8 md:row-span-2 md:self-end">
                {t.rich("pilot.statement", {
                  nowrap: (chunks) => (
                    <span className="whitespace-nowrap">{chunks}</span>
                  ),
                })}
              </p>
              <div className="md:col-span-7">
                <TrackedAnchor
                  className={cn(
                    buttonVariants({ size: "cta", variant: "inverse" })
                  )}
                  eventName="cta_click"
                  eventProperties={{ location: "homepage_workflow_launch" }}
                  href="/workflow-pilot"
                >
                  {t("pilot.cta")}
                </TrackedAnchor>
              </div>
            </div>
            <ul className="mt-14 grid gap-x-6 gap-y-8 border-t border-ink-line pt-8 md:grid-cols-3 lg:mt-16">
              {buildOptions.map((option) => (
                <li key={option.number}>
                  <h3 className="type-title">
                    {t(`pilot.${option.key}.title` as const)}
                  </h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-[1.6] text-on-ink-muted">
                    {t(`pilot.${option.key}.description` as const)}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-10 border-t border-ink-line pt-6">
              <p className="operational-label text-on-ink-muted">
                {t("pilot.environment")}
              </p>
              <PlatformLogoStrip tone="inverse" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-anchor bg-canvas" id="estimate">
        <div className="section-shell">
          <div className="atlas-section">
            <SectionHead
              label={t("estimate.label")}
              lead={t("estimate.lead")}
              title={t("estimate.title")}
            />
            <div className="grid md:grid-cols-12 md:gap-6">
              <p className="mt-4 operational-label text-muted-foreground md:col-span-9 md:col-start-4">
                {t("estimate.note")}
              </p>
            </div>
            <div className="mt-12 border-t border-ink bg-surface-raised lg:mt-16">
              <WorkflowOpportunityCalculator emailEndpoint={estimateEndpoint} />
            </div>
          </div>
        </div>
      </section>

      <section className="section-anchor" id="faq">
        <div className="section-shell">
          <div className="atlas-section">
            <SectionHead label={t("faq.label")} title={t("faq.title")} />
            <div className="mt-10 grid md:grid-cols-12 md:gap-6">
              <div className="border-t border-line-strong md:col-span-9 md:col-start-4">
                <Accordion>
                  {faqKeys.map((key, index) => (
                    <AccordionItem key={key} value={`v2-faq-${index + 1}`}>
                      <AccordionTrigger>
                        {t(`faq.${key}.question` as const)}
                      </AccordionTrigger>
                      <AccordionContent>
                        <p>{t(`faq.${key}.answer` as const)}</p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-anchor" id="discuss">
        <div className="section-shell">
          <div className="atlas-section grid gap-12 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-5 md:pr-8">
              <p className="side-label">{t("discuss.label")}</p>
              <h2 className="mt-5 max-w-[14ch] type-chapter">
                {t("discuss.title")}
              </h2>
              <p className="mt-6 max-w-[42ch] text-base leading-[1.6] text-muted-foreground">
                {t("discuss.lead")}
              </p>
              <p className="mt-10 border-t border-line pt-5 text-sm leading-[1.5] font-medium text-ink-soft">
                {t("discuss.closing")}
              </p>
            </div>
            <div className="border-t border-ink bg-surface-raised md:col-span-7">
              <WorkflowForm
                contactEmail={contactEmail}
                formEndpoint={formEndpoint}
                schedulingUrl={schedulingUrl}
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
