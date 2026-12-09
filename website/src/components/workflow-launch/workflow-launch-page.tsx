import { useTranslations } from "next-intl"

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

const buildOptions = [
  { key: "skill", number: "01" },
  { key: "plugin", number: "02" },
  { key: "application", number: "03" },
] as const

const workstreamKeys = [
  "employeeService",
  "workforceData",
  "analysis",
  "research",
  "proposals",
  "reporting",
] as const

const deliverableKeys = [
  "documented",
  "baseline",
  "redesigned",
  "testCases",
  "humanReview",
  "deployment",
  "errorAnalysis",
  "productionScope",
  "decision",
] as const

const launchSteps = [
  { key: "pick", number: "01" },
  { key: "follow", number: "02" },
  { key: "redesign", number: "03" },
  { key: "decide", number: "04" },
] as const

const faqKeys = [
  "replaceTools",
  "duration",
  "skillReliable",
  "fullApplication",
  "modelTie",
  "ownership",
  "itSecurity",
] as const

type WorkflowLaunchPageProps = {
  contactEmail: string | null
  formEndpoint: string | null
  schedulingUrl: string | null
}

const statementClass =
  "text-[clamp(1.375rem,2.3vw,2rem)] leading-[1.2] font-medium tracking-[-0.02em]"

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

export function WorkflowLaunchPage({
  contactEmail,
  formEndpoint,
  schedulingUrl,
}: WorkflowLaunchPageProps) {
  const t = useTranslations("workflowPilot")
  const nowrap = (chunks: React.ReactNode) => (
    <span className="whitespace-nowrap">{chunks}</span>
  )

  return (
    <main id="main-content">
      <section className="section-anchor" id="top">
        <div className="section-shell pt-12 pb-20 md:pt-16 lg:pt-20 lg:pb-28">
          <p className="side-label">{t("hero.label")}</p>
          <div className="mt-6 grid gap-x-6 gap-y-10 md:grid-cols-12">
            <h1 className="max-w-[14ch] type-display md:col-span-8">
              {t("hero.title")}
            </h1>
            <div className="md:col-span-4 md:self-end">
              <p className="max-w-[40ch] text-lg leading-[1.6] text-ink-soft">
                {t("hero.lead")}
              </p>
              <p className="mt-5 max-w-[40ch] text-base leading-[1.6] text-muted-foreground">
                {t("hero.body")}
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-x-6 gap-y-8 border-t border-ink pt-6 md:grid-cols-12 lg:mt-16">
            <p className={cn(statementClass, "max-w-[34ch] text-ink md:col-span-8")}>
              {t.rich("hero.statement", { nowrap })}
            </p>
            <div className="md:col-span-4">
              <TrackedAnchor
                className={cn(buttonVariants({ size: "cta" }))}
                eventName="cta_click"
                eventProperties={{ location: "workflow_launch_hero" }}
                href="#discuss"
              >
                {t("hero.cta")}
              </TrackedAnchor>
            </div>
          </div>

          <div className="mt-12 border-t border-line pt-6 lg:mt-16">
            <p className="max-w-[72ch] operational-label text-muted-foreground">
              {t("hero.environments")}
            </p>
            <PlatformLogoStrip />
          </div>
        </div>
      </section>

      <section className="section-anchor bg-canvas" id="current-work">
        <div className="section-shell">
          <div className="atlas-section">
            <SectionHead
              label={t("process.label")}
              title={t("process.title")}
            />
            <div className="mt-12 grid md:grid-cols-12 md:gap-6 lg:mt-16">
              <div className="grid gap-y-6 border-t border-ink py-7 md:col-span-9 md:col-start-4 md:grid-cols-9 md:gap-x-6">
                <p className="max-w-[54ch] text-base leading-[1.6] text-muted-foreground md:col-span-5">
                  {t("process.body")}
                </p>
                <p className="text-lg leading-[1.45] font-medium tracking-[-0.01em] text-ink md:col-span-4 md:border-l md:border-line md:pl-6">
                  {t("process.emphasis")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-anchor plate" data-theme="ink" id="build-options">
        <div className="section-shell py-16 lg:py-24">
          <div className="grid gap-x-6 gap-y-8 md:grid-cols-12">
            <div className="md:col-span-7 md:pr-8">
              <p className="side-label text-on-ink-muted">
                {t("build.label")}
              </p>
              <h2 className="mt-5 max-w-[16ch] type-chapter">
                {t("build.title")}
              </h2>
            </div>
            <p
              className={cn(
                statementClass,
                "border-t border-on-ink pt-5 text-on-ink md:col-span-5 md:col-start-8 md:self-end"
              )}
            >
              {t("build.statement")}
            </p>
          </div>

          <ol className="mt-14 grid gap-x-6 gap-y-8 border-t border-ink-line pt-8 md:grid-cols-3 lg:mt-16">
            {buildOptions.map((option) => (
              <li key={option.number}>
                <h3 className="type-title">
                  {t(`build.${option.key}.name` as const)}
                </h3>
                <p className="mt-1.5 max-w-[40ch] text-[0.9375rem] leading-[1.6] text-on-ink-muted">
                  {t(`build.${option.key}.description` as const)}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-anchor" id="workflow">
        <div className="section-shell">
          <div className="atlas-section">
            <SectionHead
              label={t("workflow.label")}
              title={t("workflow.title")}
            />
            <div className="mt-12 grid md:grid-cols-12 md:gap-6 lg:mt-16">
              <dl className="grid gap-y-6 border-t border-ink py-7 md:col-span-9 md:col-start-4 md:grid-cols-9 md:gap-x-6">
                <div className="md:col-span-4">
                  <dt className="operational-label text-muted-foreground">
                    {t("workflow.todayLabel")}
                  </dt>
                  <dd className="mt-3 max-w-[44ch] text-base leading-[1.6] text-muted-foreground">
                    {t("workflow.today")}
                  </dd>
                </div>
                <div className="border-t border-line pt-6 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-6">
                  <dt className="operational-label text-ink">
                    {t("workflow.afterLabel")}
                  </dt>
                  <dd className="mt-3 text-lg leading-[1.3] font-medium tracking-[-0.015em] text-ink md:text-[1.375rem] md:leading-[1.25] md:tracking-[-0.02em]">
                    {t("workflow.after")}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="section-anchor bg-canvas" id="good-first-workflows">
        <div className="section-shell">
          <div className="atlas-section">
            <SectionHead
              label={t("workstreams.label")}
              lead={t("workstreams.lead")}
              title={t("workstreams.title")}
            />
            <div className="mt-12 grid md:grid-cols-12 md:gap-6 lg:mt-16">
              <ul className="md:col-span-9 md:col-start-4">
                {workstreamKeys.map((key) => (
                  <li
                    className="grid gap-2 border-t border-line py-6 first:border-ink md:grid-cols-9 md:gap-6"
                    key={key}
                  >
                    <h3 className="type-title md:col-span-3">
                      {t(`workstreams.${key}.name` as const)}
                    </h3>
                    <p className="max-w-[58ch] text-base leading-[1.6] text-muted-foreground md:col-span-6">
                      {t(`workstreams.${key}.description` as const)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-anchor" id="deliverables">
        <div className="section-shell">
          <div className="atlas-section">
            <SectionHead
              label={t("deliverables.label")}
              title={t("deliverables.title")}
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
                    className="border-t border-line py-4 type-title first:border-ink"
                    key={key}
                  >
                    {t(`deliverables.${key}` as const)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-anchor bg-canvas" id="launch">
        <div className="section-shell">
          <div className="atlas-section">
            <SectionHead
              label={t("launch.label")}
              lead={t("launch.lead")}
              title={t("launch.title")}
            />
            <div className="mt-12 grid md:grid-cols-12 md:gap-6 lg:mt-16">
              <ol className="md:col-span-9 md:col-start-4">
                {launchSteps.map((step) => (
                  <li
                    className="grid gap-2 border-t border-line py-6 first:border-ink md:grid-cols-9 md:gap-6"
                    key={step.number}
                  >
                    <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 md:col-span-3">
                      <span className="pt-0.5 text-sm font-medium text-signal-strong tabular-nums">
                        {step.number}
                      </span>
                      <h3 className="type-title">
                        {t(`launch.${step.key}.name` as const)}
                      </h3>
                    </div>
                    <p className="max-w-[58ch] pl-14 text-base leading-[1.6] text-muted-foreground md:col-span-6 md:pl-0">
                      {t(`launch.${step.key}.description` as const)}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="section-anchor" id="faq">
        <div className="section-shell">
          <div className="atlas-section">
            <SectionHead
              label={t("faq.label")}
              title={t("faq.title")}
            />
            <div className="mt-10 grid md:grid-cols-12 md:gap-6">
              <div className="border-t border-line-strong md:col-span-9 md:col-start-4">
                <Accordion>
                  {faqKeys.map((key, index) => (
                    <AccordionItem
                      key={key}
                      value={`workflow-launch-faq-${index + 1}`}
                    >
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
                initialPracticeInterest="general"
                schedulingUrl={schedulingUrl}
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
