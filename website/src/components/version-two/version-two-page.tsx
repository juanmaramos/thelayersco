import Image from "next/image"
import { IconArrowNarrowRight } from "@tabler/icons-react"

import { WorkflowOpportunityCalculator } from "@/components/calculator/workflow-opportunity-calculator"
import { WorkflowForm } from "@/components/forms/workflow-form"
import {
  BaselineComparisonFigure,
  HandoverPackageFigure,
  HeroLayersFigure,
} from "@/components/illustrations/operational-figures"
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

const outcomes = [
  {
    name: "Less waiting",
    description: "Move work through review and approval sooner.",
  },
  {
    name: "More time for judgment",
    description: "Take preparation and repeat handling off experts' plates.",
  },
  {
    name: "Room for more work",
    description: "Increase output without adding more manual coordination.",
  },
  {
    name: "Lower effort per case",
    description: "Reduce the work behind each completed case or deliverable.",
  },
] as const

const deliverables = [
  {
    name: "Your method, written down so the system can follow it",
    description:
      "Only the information this workflow needs, with an owner who keeps it current.",
  },
  {
    name: "AI and software, each with a role",
    description:
      "AI handles language and context. Software handles calculations and hard rules.",
  },
  {
    name: "A clear before-and-after",
    description:
      "Pick two measures before we start, usually cycle time and error rate. We report the same ones after launch.",
  },
  {
    name: "Your team, ready to run it",
    description:
      "Someone on your team owns it after handover, with the tests and documentation to run it.",
  },
] as const

const workflowPatterns = [
  {
    name: "Intake and case handling",
    description:
      "Requests arrive through email, forms, and documents. We turn them into complete cases and send each one to the right owner. Everyone can see what is still open.",
    layout: "md:col-span-7",
  },
  {
    name: "Data preparation and reconciliation",
    description:
      "We bring spreadsheet and system data into one place. Then we apply the business rules and send gaps back to the owner before anyone relies on the data.",
    layout: "md:col-span-5",
  },
  {
    name: "Document and evidence analysis",
    description:
      "We pull the relevant evidence from source material and send uncertain cases to the expert responsible.",
    layout: "md:col-span-4",
  },
  {
    name: "Deliverable production and approval",
    description:
      "We turn a repeatable method into a production flow for reports, assessments, proposals, or other client deliverables. An expert still reviews before anything goes out.",
    layout: "md:col-span-4",
  },
  {
    name: "Reporting and monitoring",
    description:
      "We collect updates and calculate the measures people use. When a change needs a decision, we flag it before the next review.",
    layout: "md:col-span-4",
  },
] as const

const engagementSteps = [
  {
    number: "01",
    title: "Measure and test",
    description:
      "We record what happens today, then run the new flow on real examples.",
    decision: "Did it improve the result without lowering quality?",
  },
  {
    number: "02",
    title: "Make it ready for production",
    description:
      "We connect the systems and handle exceptions. Human review stays where the work needs it.",
    decision: "Can your team use it safely in the real environment?",
  },
  {
    number: "03",
    title: "See how it holds up",
    description:
      "Once it is running, we watch the agreed measure and fix what breaks. Your team then takes over.",
    decision: "Is it worth expanding?",
  },
] as const

const homepageBuildOptions = [
  {
    number: "01",
    title: "Skill",
    description:
      "Package the methodology, templates, examples, and review points inside an approved AI workspace.",
  },
  {
    number: "02",
    title: "Plugin",
    description:
      "Connect files, systems, and actions, with deterministic checks around exact work.",
  },
  {
    number: "03",
    title: "Application",
    description:
      "Add dedicated software only when shared state, queues, or permissions require it.",
  },
] as const

const faqItems = [
  {
    question: "What do you mean by an AI workflow?",
    answer:
      "AI is one part of the workflow. It prepares work that depends on language or context, while software handles calculations, permissions, and hard rules. People still make consequential decisions.",
  },
  {
    question: "What is a good first workflow?",
    answer:
      "Look for work that is frequent and painful, has a known output and clear owner, includes representative examples, and can receive a quick human review.",
  },
  {
    question: "Do we need to replace our existing platforms?",
    answer:
      "Usually not. Run the workflow in your approved AI environment, and connect only what it needs. Important instructions, tests, decision rules, and data boundaries stay documented so they can move where the target environment supports them.",
  },
  {
    question: "What remains under human control?",
    answer:
      "People remain responsible for employment, legal, financial, regulated, and commercial decisions. The system can prepare evidence or draft the work, but the accountable person makes the call.",
  },
  {
    question: "How do you prove the result?",
    answer:
      "Before we build, we agree today's baseline and two or three measures that matter to you, such as cycle time, error rate, or expert hours. We use the same scorecard before and after launch.",
  },
  {
    question: "What happens before production?",
    answer:
      "We measure the current process and test the new one on real examples. Production starts only when the result, quality bar, deployment path, and owner are clear.",
  },
  {
    question: "How do you work with IT, security, and compliance?",
    answer:
      "The business owner remains accountable for the workflow. With your technical teams, we agree the data boundary, access, controls, and risk review before production. Connectors use your existing sign-in, get only the permissions they need, and log every call.",
  },
] as const

export type VersionTwoHeroBackground = "solid" | "still-life" | "colorflow"

type VersionTwoPageProps = {
  contactEmail: string | null
  estimateEndpoint: string | null
  formEndpoint: string | null
  heroBackground?: VersionTwoHeroBackground
  schedulingUrl: string | null
}

export function VersionTwoPage({
  contactEmail,
  estimateEndpoint,
  formEndpoint,
  heroBackground = "still-life",
  schedulingUrl,
}: VersionTwoPageProps) {
  const usesColorflow = heroBackground === "colorflow"
  const usesSolid = heroBackground === "solid"

  return (
    <main id="main-content">
      <section
        className="section-anchor relative overflow-hidden border-b border-line bg-signal-strong text-on-ink"
        data-theme="signal"
        id="top"
      >
        {usesSolid ? null : usesColorflow ? (
          <>
            <div
              aria-hidden="true"
              className="colorflow-static-fallback absolute inset-0"
            />
            <iframe
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden h-full w-full border-0 motion-safe:block"
              height="1200"
              loading="eager"
              referrerPolicy="no-referrer"
              sandbox="allow-same-origin allow-scripts"
              src="https://colorflow-embed.b-cdn.net/embed.html#e=upk8sqkz"
              tabIndex={-1}
              title="Decorative animated Colorflow background"
              width="1600"
            />
          </>
        ) : (
          <Image
            alt=""
            aria-hidden="true"
            className="hidden object-cover object-center md:block"
            fill
            priority
            sizes="100vw"
            src="/images/hero-operational-still-life-2x.webp"
          />
        )}
        {usesSolid ? null : (
          <div
            aria-hidden="true"
            className={cn(
              "absolute inset-0",
              usesColorflow ? "bg-ink/35" : "bg-ink/25"
            )}
          />
        )}

        <div className="section-shell relative z-10 flex flex-col justify-between py-16 sm:py-20 lg:min-h-[calc(100svh-4.5rem)] lg:py-24">
          <div className="grid gap-10 md:grid-cols-12 md:items-end md:gap-6">
            <div className="md:col-span-7">
              <p className="operational-label text-on-ink">
                Workflow transformation and implementation
              </p>
              <h1 className="mt-7 max-w-[11ch] font-editorial text-[clamp(3.75rem,8vw,7.25rem)] leading-[0.88] font-normal tracking-[-0.055em]">
                Turn manual workflows into production systems.
              </h1>
              <p className="mt-8 max-w-[30ch] text-xl leading-8 text-on-ink lg:text-2xl lg:leading-9">
                AI on top of a messy process is still a messy process.
              </p>
            </div>
            <div className="hidden md:col-span-5 md:block">
              <HeroLayersFigure className="ml-auto max-w-lg" />
            </div>
          </div>

          <div className="mt-16 grid gap-8 border-t border-white/55 pt-7 md:grid-cols-12 md:gap-6 lg:mt-24">
            <p className="max-w-[52ch] text-lg leading-8 text-on-ink md:col-span-7 lg:text-xl">
              We work alongside the people who run one People, Workforce or client-delivery workflow. Together we redesign it, build the tested system that runs it in the AI tools your company already approves, and measure the result against today&apos;s baseline.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row md:col-span-5 md:justify-end">
              <TrackedAnchor
                className={buttonVariants({ size: "cta", variant: "inverse" })}
                eventName="cta_click"
                eventProperties={{ location: "hero" }}
                href="#discuss"
              >
                Discuss one workflow
                <IconArrowNarrowRight data-icon="inline-end" />
              </TrackedAnchor>
              <TrackedAnchor
                className={cn(
                  buttonVariants({ size: "cta", variant: "inverseOutline" }),
                  usesColorflow && "bg-ink/35"
                )}
                eventName="cta_click"
                eventProperties={{ location: "hero_secondary" }}
                href="#deliverable"
              >
                See what you get
              </TrackedAnchor>
            </div>
          </div>

          <dl className="mt-12 grid border-t border-l border-line text-foreground sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {outcomes.map((outcome) => (
              <div className="border-r border-b border-line bg-background p-5 sm:p-6" key={outcome.name}>
                <dt className="text-base font-semibold">{outcome.name}</dt>
                <dd className="mt-2 text-[0.9375rem] leading-[1.6] text-muted-foreground">{outcome.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-anchor border-b border-line bg-background" id="layers-fit">
        <div className="section-shell py-20 sm:py-24 lg:py-28">
          <div className="grid gap-8 md:grid-cols-12 md:gap-6">
            <p className="operational-label text-signal-strong md:col-span-4">
              How it fits
            </p>
            <h2 className="max-w-[16ch] font-editorial text-[clamp(3rem,5.8vw,5.75rem)] leading-[0.92] font-normal tracking-[-0.045em] md:col-span-8">
              We redesign your workflow with your team. You run it where it works best.
            </h2>
          </div>

          <ol className="mt-12 grid border-t border-l border-line-strong md:grid-cols-3 lg:mt-16">
            <li className="flex min-h-56 flex-col justify-between border-r border-b border-line-strong p-6 lg:p-8">
              <span className="font-mono text-xs text-signal-strong">01</span>
              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.03em]">
                  Redesign it with the people who do it.
                </h3>
                <p className="mt-4 max-w-[34ch] text-[0.9375rem] leading-[1.6] text-muted-foreground">
                  We work with the process owner and the people who handle the cases every day.
                </p>
              </div>
            </li>
            <li className="flex min-h-56 flex-col justify-between border-r border-b border-line-strong bg-canvas p-6 lg:p-8">
              <span className="font-mono text-xs text-signal-strong">02</span>
              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.03em]">
                  You run it in your approved AI platform.
                </h3>
                <p className="mt-4 max-w-[34ch] text-[0.9375rem] leading-[1.6] text-muted-foreground">
                  A workflow pilot turns the first workstream into a tested working version for Claude, ChatGPT Work, Codex, Gemini, or your internal assistant.
                </p>
              </div>
            </li>
            <li className="flex min-h-56 flex-col justify-between border-r border-b border-line-strong p-6 lg:p-8">
              <span className="font-mono text-xs text-signal-strong">03</span>
              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.03em]">
                  Connect only what it needs.
                </h3>
                <p className="mt-4 max-w-[34ch] text-[0.9375rem] leading-[1.6] text-muted-foreground">
                  We link the systems the workflow touches through your existing sign-in, with only the permissions it needs and every call logged.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="section-anchor border-b border-line bg-background" id="problem">
        <div className="section-shell py-20 sm:py-24 lg:py-28">
          <div className="grid gap-8 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-7">
              <p className="operational-label text-signal-strong">Built from real cases</p>
              <h2 className="mt-6 max-w-[13ch] font-editorial text-[clamp(3rem,5.8vw,5.75rem)] leading-[0.92] font-normal tracking-[-0.045em]">
                We start with your hardest real cases.
              </h2>
            </div>
            <p className="max-w-[42ch] self-end text-lg leading-8 text-muted-foreground md:col-span-5">
              We work directly with the people who run the process. Their cases show us where it breaks and what the new system has to handle.
            </p>
          </div>

          <ol className="mt-14 grid border-t border-l border-line-strong md:grid-cols-3 lg:mt-20">
            <li className="flex min-h-56 flex-col justify-between border-r border-b border-line-strong p-6 lg:p-8">
              <span className="font-mono text-xs text-signal-strong">01</span>
              <div>
                <h3 className="text-xl font-semibold tracking-[-0.025em]">Follow real cases</h3>
                <p className="mt-4 max-w-[34ch] text-[0.9375rem] leading-[1.6] text-muted-foreground">
                  We follow a case from request to decision and note every handoff, wait, and workaround. Many of the rules were never written down.
                </p>
              </div>
            </li>
            <li className="flex min-h-56 flex-col justify-between border-r border-b border-line-strong p-6 lg:p-8">
              <span className="font-mono text-xs text-signal-strong">02</span>
              <div>
                <h3 className="text-xl font-semibold tracking-[-0.025em]">Build for the difficult cases</h3>
                <p className="mt-4 max-w-[34ch] text-[0.9375rem] leading-[1.6] text-muted-foreground">
                  We use the systems and policies already in place. Exceptions are part of the test from the beginning.
                </p>
              </div>
            </li>
            <li className="flex min-h-56 flex-col justify-between border-r border-b border-line-strong bg-canvas p-6 lg:p-8">
              <span className="font-mono text-xs text-signal-strong">03</span>
              <div>
                <h3 className="text-xl font-semibold tracking-[-0.025em]">Carry it into use</h3>
                <p className="mt-4 max-w-[34ch] text-[0.9375rem] leading-[1.6] text-muted-foreground">
                  The team that learns the workflow also builds it and proves it in use. Handover includes the checks and documentation your team needs.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="section-anchor" id="deliverable">
        <div className="section-shell py-20 sm:py-24 lg:py-32">
          <div className="grid gap-8 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-7">
              <p className="operational-label text-signal-strong">What you get</p>
              <h2 className="mt-6 max-w-[12ch] font-editorial text-[clamp(3rem,5.8vw,5.75rem)] leading-[0.92] font-normal tracking-[-0.045em]">
                Working systems your team can take over.
              </h2>
              <p className="mt-7 max-w-[44ch] text-base leading-7 text-muted-foreground">
                Everything your team needs to run the new workflow without us.
              </p>
            </div>
            <div className="self-center md:col-span-5">
              <HandoverPackageFigure className="max-w-md md:ml-auto" />
            </div>
          </div>

          <div className="mt-14 grid border-t border-l border-line-strong sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {deliverables.map((item, index) => (
              <article className="flex min-h-64 flex-col border-r border-b border-line-strong p-6 lg:min-h-72 lg:p-8" key={item.name}>
                <span className="font-mono text-xs text-signal-strong">{String(index + 1).padStart(2, "0")}</span>
                <div className="mt-14">
                  <h3 className="min-h-14 max-w-[16ch] text-xl leading-7 font-semibold tracking-[-0.025em]">{item.name}</h3>
                  <p className="mt-4 text-[0.9375rem] leading-[1.6] text-muted-foreground">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section-anchor bg-signal-strong text-on-ink"
        data-theme="signal"
        id="build-options"
      >
        <div className="section-shell py-20 sm:py-24 lg:py-32">
          <div className="grid gap-10 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-7">
              <p className="operational-label text-on-ink">
                Workflow pilot
              </p>
              <h2 className="mt-6 max-w-[11ch] font-editorial text-[clamp(3rem,5.8vw,5.75rem)] leading-[0.92] font-normal tracking-[-0.045em]">
                Turn one repeatable workstream into a working AI skill or plugin.
              </h2>
              <p className="mt-7 max-w-[50ch] text-base leading-7 text-on-ink">
                We map how the workflow runs today, remove the steps nobody
                needs, and build the smallest reliable version inside the AI
                environment your team already uses.
              </p>

              <div className="mt-8 border-t border-white/45 pt-5">
                <p className="font-mono text-[0.6875rem] leading-5 tracking-[0.05em] text-on-ink uppercase">
                  Run it in your approved AI environment
                </p>
                <PlatformLogoStrip tone="inverse" />
                <p className="mt-4 text-[0.9375rem] leading-[1.6] text-on-ink">
                  Examples include Claude, ChatGPT Work, Codex, Gemini, and internal assistants.
                </p>
              </div>
            </div>

            <div className="self-end border-t border-white/45 md:col-span-5">
              {homepageBuildOptions.map((option) => (
                <article
                  className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3 border-b border-white/35 py-5 sm:grid-cols-[2.5rem_minmax(0,1fr)] sm:py-6"
                  key={option.number}
                >
                  <span className="font-mono text-xs text-on-ink">
                    {option.number}
                  </span>
                  <div>
                    <h3 className="text-xl leading-7 font-semibold tracking-[-0.025em]">
                      {option.title}
                    </h3>
                    <p className="mt-2 max-w-[48ch] text-[0.9375rem] leading-[1.6] text-on-ink">
                      {option.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-white/45 pt-7 sm:flex-row sm:items-center">
            <p className="max-w-[62ch] text-base leading-7 text-on-ink">
              A workflow pilot takes 4–6 weeks on your real cases and ends
              with a clear go or no-go for production.
            </p>
            <TrackedAnchor
              className={cn(
                buttonVariants({ size: "cta", variant: "inverse" }),
                "shrink-0"
              )}
              eventName="cta_click"
              eventProperties={{ location: "homepage_workflow_launch" }}
              href="/workflow-pilot"
            >
              How a workflow pilot works
              <IconArrowNarrowRight data-icon="inline-end" />
            </TrackedAnchor>
          </div>
        </div>
      </section>

      <section className="section-anchor border-y border-line bg-canvas" id="patterns">
        <div className="section-shell py-20 sm:py-24 lg:py-32">
          <div className="grid gap-8 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-8">
              <p className="operational-label text-signal-strong">Where this applies</p>
              <h2 className="mt-6 max-w-[12ch] font-editorial text-[clamp(3rem,5.6vw,5.5rem)] leading-[0.92] font-normal tracking-[-0.045em]">
                Different workflows, the same failure points.
              </h2>
            </div>
            <p className="max-w-[42ch] self-end text-base leading-7 text-muted-foreground md:col-span-4">
              An intake queue and a monthly report look unrelated. Both break when information is missing or nobody owns the approval.
            </p>
          </div>

          <ol className="mt-14 grid border-t border-l border-line-strong md:grid-cols-12 lg:mt-20">
            {workflowPatterns.map((pattern, index) => (
              <li
                className={cn(
                  "flex min-h-64 flex-col justify-between border-r border-b border-line-strong p-6 sm:p-8 lg:min-h-72 lg:p-10",
                  index % 2 === 0 ? "bg-background" : "bg-surface-muted",
                  pattern.layout
                )}
                key={pattern.name}
              >
                <span className="font-mono text-xs text-signal-strong">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="max-w-[18ch] text-2xl leading-8 font-semibold tracking-[-0.03em]">
                    {pattern.name}
                  </h3>
                  <p className="mt-5 max-w-[58ch] text-[0.9375rem] leading-[1.6] text-muted-foreground">
                    {pattern.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-line-strong pt-7 sm:flex-row sm:items-center">
            <p className="max-w-[68ch] text-base leading-7 text-muted-foreground">
              Good first candidates are frequent and painful, with a clear owner
              and real examples we can test on.
            </p>
            <TrackedAnchor
              className={cn(buttonVariants({ size: "text", variant: "link" }), "shrink-0")}
              eventName="cta_click"
              eventProperties={{ location: "workflow_patterns" }}
              href="#discuss"
            >
              Discuss one workflow
              <IconArrowNarrowRight className="text-action-arrow" data-icon="inline-end" />
            </TrackedAnchor>
          </div>
        </div>
      </section>

      <section
        className="section-anchor border-b border-ink-line bg-ink text-on-ink"
        data-theme="ink"
        id="estimate"
      >
        <div className="section-shell py-20 sm:py-24 lg:py-32">
          <div className="grid gap-8 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-8">
              <p className="operational-label text-signal-on-ink">Workflow opportunity estimate</p>
              <h2 className="mt-6 max-w-[12ch] font-editorial text-[clamp(3rem,5.6vw,5.5rem)] leading-[0.92] font-normal tracking-[-0.045em]">
                Put a number on the opportunity.
              </h2>
            </div>
            <div className="self-end md:col-span-4">
              <p className="max-w-[42ch] text-base leading-7 text-on-ink-muted">
                Three inputs show how much team capacity a well-suited workflow could return each year.
              </p>
              <p className="mt-5 font-mono text-[0.6875rem] leading-5 tracking-[0.05em] text-on-ink-muted uppercase">
                No contact details required
              </p>
            </div>
          </div>

          <div className="mt-14 border border-ink-line lg:mt-20">
            <WorkflowOpportunityCalculator emailEndpoint={estimateEndpoint} />
          </div>
        </div>
      </section>

      <section className="section-anchor" id="approach">
        <div className="section-shell py-20 sm:py-24 lg:py-32">
          <div className="grid gap-8 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-7">
              <p className="operational-label text-signal-strong">How we work</p>
              <h2 className="mt-6 max-w-[12ch] font-editorial text-[clamp(3rem,5.8vw,5.75rem)] leading-[0.92] font-normal tracking-[-0.045em]">
                Prove the result before you expand.
              </h2>
              <p className="mt-7 max-w-[32ch] text-base leading-7 text-muted-foreground">
                We measure today&apos;s baseline first, then the same measures after the change. The numbers decide what to build next.
              </p>
            </div>
            <div className="w-full max-w-md self-center md:col-span-5 md:ml-auto">
              <BaselineComparisonFigure />
            </div>
          </div>

          <ol className="mt-14 grid border-t border-l border-line-strong md:grid-cols-3 lg:mt-20">
            {engagementSteps.map((step) => (
              <li className="flex min-h-80 flex-col justify-between border-r border-b border-line-strong p-6 lg:min-h-96 lg:p-8" key={step.number}>
                <span className="font-mono text-xs text-signal-strong">{step.number}</span>
                <div>
                  <h3 className="max-w-[15ch] text-2xl leading-7 font-semibold tracking-[-0.03em]">{step.title}</h3>
                  <p className="mt-5 text-[0.9375rem] leading-[1.6] text-muted-foreground">{step.description}</p>
                  <p className="mt-6 border-t border-line pt-4 text-sm leading-6 font-medium">{step.decision}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-anchor" id="faq">
        <div className="section-shell grid gap-12 py-20 sm:py-24 md:grid-cols-12 md:gap-6 lg:py-32">
          <div className="md:col-span-5 md:pr-10">
            <p className="operational-label text-signal-strong">Before we start</p>
            <h2 className="mt-6 max-w-[10ch] font-editorial text-[clamp(3rem,5.6vw,5.5rem)] leading-[0.92] font-normal tracking-[-0.045em]">
              Common questions.
            </h2>
          </div>

          <div className="border-t border-line-strong md:col-span-7">
            <Accordion>
              {faqItems.map((item, index) => (
                <AccordionItem key={item.question} value={`v2-faq-${index + 1}`}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>
                    <p>{item.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <section
        className="section-anchor bg-ink text-on-ink"
        data-theme="ink"
        id="discuss"
      >
        <div className="section-shell grid py-20 sm:py-24 md:grid-cols-12 lg:py-32">
          <div className="flex flex-col justify-between gap-12 border border-ink-line p-6 sm:p-9 md:col-span-5 md:border-r-0 lg:p-12">
            <div>
              <p className="operational-label text-signal-on-ink">Get in touch</p>
              <h2 className="mt-6 max-w-[10ch] font-editorial text-[clamp(3rem,5.2vw,5rem)] leading-[0.92] font-normal tracking-[-0.045em]">
                Show us the workflow you want to fix.
              </h2>
              <p className="mt-7 max-w-[42ch] text-base leading-7 text-on-ink-muted">
                Tell us how it runs today, who owns it, and what a better result looks like. A few real examples are enough to see where AI or software can help.
              </p>
            </div>
            <p className="border-t border-ink-line pt-6 font-mono text-[0.6875rem] leading-5 tracking-[0.05em] text-on-ink-muted">
              ONE WORKFLOW. ONE BASELINE. ONE MEASURABLE RESULT.
            </p>
          </div>

          <div className="border border-ink-line bg-background text-foreground md:col-span-7">
            <WorkflowForm
              contactEmail={contactEmail}
              formEndpoint={formEndpoint}
              schedulingUrl={schedulingUrl}
            />
          </div>
        </div>
      </section>
    </main>
  )
}
