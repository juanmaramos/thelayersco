import { WorkflowOpportunityCalculator } from "@/components/calculator/workflow-opportunity-calculator"
import { WorkflowForm } from "@/components/forms/workflow-form"
import { DitherPrint } from "@/components/illustrations/prints/dither-print"
import { PlatformLogoStrip } from "@/components/site/platform-logo-strip"
import { PracticeInterestLink } from "@/components/site/practice-interest-link"
import { TrackedAnchor } from "@/components/site/tracked-anchor"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Held: prior-employment proof line. Do not enable until the founder, employer,
// IP and confidentiality check is recorded (LayerOS
// company/decisions/2026-12-07-website-direction-and-pilot-naming.md).
const SHOW_TEAM_PROOF_LINE = false
const teamProofLine =
  "Our team has built the connectors that put millions of records and proprietary methodology to work for global insurance, human-capital and consulting organisations across the US and Europe, opening new analytics and new products for market."

const problemBlocks = [
  {
    name: "From individual productivity to team capacity",
    description:
      "Move beyond isolated AI use and change how a whole process runs.",
  },
  {
    name: "From prototypes to tested systems",
    description:
      "Evaluate against your real cases, with integration and human review designed in.",
  },
  {
    name: "From experimentation to a measured result",
    description:
      "Agree a baseline first, then measure what actually improves.",
  },
] as const

const practices = [
  {
    name: "People and Workforce operations",
    description:
      "Reduce the preparation and coordination load on HR and workforce teams, with people staying in control of every material decision.",
    examples:
      "Employee-service case preparation, workforce-data preparation, policy lookup with cited sources.",
    interest: "people-workforce",
    cta: "Discuss a People and Workforce workflow",
  },
  {
    name: "Professional-services delivery",
    description:
      "Accelerate research, analysis, and client deliverables without taking expert judgment out of the loop.",
    examples:
      "Evidence and research assembly, methodology-to-deliverable production, recurring reporting and quality review.",
    interest: "professional-services",
    cta: "Discuss a delivery workflow",
  },
] as const

const pilotScope = [
  "A baseline of how the workflow performs today",
  "A redesigned workflow",
  "A working version tested on representative cases",
  "A human-review and exception model",
  "A deployment and security path",
  "Production scope, a recommendation, and a go or no-go",
] as const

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
      "We agree who will own it before we start, and hand over the tests and documentation they need to run it.",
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
      "The business owner remains accountable for the workflow. With your technical teams, we agree the data boundary, access, controls, and risk review before production. We agree access, permissions, and logging with your IT team before anything connects.",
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
              Turn manual workflows into production systems.
            </h1>
            <p className="mt-8 max-w-[44ch] text-lg leading-[1.6] text-on-ink-muted">
              <span className="font-semibold text-on-ink">
                AI on top of a messy process is still a messy process.
              </span>{" "}
              We work alongside the people who run one People, Workforce or client-delivery workflow. Together we redesign it, build the tested system that runs it in the AI tools your company already approves, and measure the result against today&apos;s baseline.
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
                Discuss one workflow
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
                See what you get
              </TrackedAnchor>
            </div>
          </div>
        </div>

        <div className="section-shell pb-20 lg:pb-28">
          <dl className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-0">
            {outcomes.map((outcome) => (
              <div
                className="border-t border-ink pt-4 pb-8 lg:border-t-0 lg:border-l lg:pt-5 lg:pr-6 lg:pb-10 lg:pl-5 lg:first:border-l-0 lg:first:pl-0"
                key={outcome.name}
              >
                <dt className="type-title">{outcome.name}</dt>
                <dd className="mt-1.5 text-[0.9375rem] leading-[1.6] text-muted-foreground">
                  {outcome.description}
                </dd>
              </div>
            ))}
          </dl>

          {SHOW_TEAM_PROOF_LINE ? (
            <p className="mt-14 max-w-[62ch] border-t border-line pt-8 text-lg leading-[1.6] text-ink-soft">
              {teamProofLine}
            </p>
          ) : null}
        </div>
      </section>

      <section className="section-anchor" id="layers-fit">
        <div className="section-shell">
          <div className="atlas-section">
            <SectionHead
              label="The problem"
              lead="Many teams already have approved AI tools. Individual productivity helps, but changing a workflow takes a redesigned process, tested outputs, a clear owner, and a measured baseline."
              title="Your teams already have AI. Now make it operational."
            />
            <div className="mt-12 grid md:grid-cols-12 md:gap-6 lg:mt-16">
              <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 md:col-span-9 md:col-start-4 md:grid-cols-3">
                {problemBlocks.map((block) => (
                  <li className="border-t border-line-strong pt-5" key={block.name}>
                    <h3 className="type-title">{block.name}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-[1.6] text-muted-foreground">
                      {block.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-anchor bg-canvas" id="who-we-help">
        <div className="section-shell">
          <div className="atlas-section">
            <SectionHead
              label="Who we help"
              lead="We work with teams that depend on specialist knowledge, complex processes, and consistent delivery."
              title="For teams where expertise matters."
            />
            <div className="mt-12 grid md:grid-cols-12 md:gap-6 lg:mt-16">
              <ul className="md:col-span-9 md:col-start-4">
                {practices.map((practice) => (
                  <li
                    className="grid gap-4 border-t border-line py-7 first:border-ink md:grid-cols-9 md:gap-6"
                    key={practice.name}
                  >
                    <h3 className="type-title md:col-span-3">{practice.name}</h3>
                    <div className="md:col-span-6">
                      <p className="max-w-[58ch] text-base leading-[1.6] text-muted-foreground">
                        {practice.description}
                      </p>
                      <p className="mt-3 max-w-[58ch] text-[0.9375rem] leading-[1.6] text-muted-foreground">
                        {practice.examples}
                      </p>
                      <div className="mt-5">
                        <PracticeInterestLink interest={practice.interest}>
                          {practice.cta}
                        </PracticeInterestLink>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-anchor bg-canvas" id="problem">
        <div className="section-shell">
          <div className="atlas-section">
            <SectionHead
              label="Built from real cases"
              lead="We work directly with the people who run the process. Their cases show us where it breaks and what the new system has to handle."
              title="We start with your hardest real cases."
            />
            <div className="mt-12 grid md:grid-cols-12 md:gap-6 lg:mt-16">
              <ul className="md:col-span-9 md:col-start-4">
                <li className="grid gap-2 border-t border-line py-6 md:grid-cols-9 md:gap-6">
                  <h3 className="type-title md:col-span-3">Follow real cases</h3>
                  <p className="max-w-[58ch] text-base leading-[1.6] text-muted-foreground md:col-span-6">
                    We follow a case from request to decision and note every handoff, wait, and workaround. Many of the rules were never written down.
                  </p>
                </li>
                <li className="grid gap-2 border-t border-line py-6 md:grid-cols-9 md:gap-6">
                  <h3 className="type-title md:col-span-3">Build for the difficult cases</h3>
                  <p className="max-w-[58ch] text-base leading-[1.6] text-muted-foreground md:col-span-6">
                    We use the systems and policies already in place. Exceptions are part of the test from the beginning.
                  </p>
                </li>
                <li className="grid gap-2 border-t border-line py-6 md:grid-cols-9 md:gap-6">
                  <h3 className="type-title md:col-span-3">Carry it into use</h3>
                  <p className="max-w-[58ch] text-base leading-[1.6] text-muted-foreground md:col-span-6">
                    The team that learns the workflow also builds it and proves it in use. Handover includes the checks and documentation your team needs.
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
              label="What you get"
              lead="Everything your team needs to run the new workflow without us."
              title="Working systems your team can take over."
            />
            <div className="mt-12 grid gap-12 md:grid-cols-12 md:gap-6 lg:mt-16">
              <div className="min-w-0 md:col-span-5 md:self-start">
                <div className="flex aspect-[480/560] max-w-[30rem] items-center justify-center overflow-hidden bg-ink">
                  <DitherPrint className="shrink-0" name="handover" />
                </div>
              </div>
              <ul className="md:col-span-7 md:pl-6">
                {deliverables.map((item) => (
                  <li
                    className="border-t border-line py-6 first:border-ink"
                    key={item.name}
                  >
                    <h3 className="max-w-[34ch] type-title">{item.name}</h3>
                    <p className="mt-2 max-w-[56ch] text-base leading-[1.6] text-muted-foreground">
                      {item.description}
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
              label="Where this applies"
              lead="An intake queue and a monthly report look unrelated. Both break when information is missing or nobody owns the approval."
              title="Different workflows, the same failure points."
            />
            <div className="mt-12 grid md:grid-cols-12 md:gap-6 lg:mt-16">
              <div className="md:col-span-9 md:col-start-4">
                <ul>
                  {workflowPatterns.map((pattern) => (
                    <li
                      className="grid gap-2 border-t border-line py-6 md:grid-cols-9 md:gap-6"
                      key={pattern.name}
                    >
                      <h3 className="type-title md:col-span-3">{pattern.name}</h3>
                      <p className="max-w-[58ch] text-base leading-[1.6] text-muted-foreground md:col-span-6">
                        {pattern.description}
                      </p>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-ink pt-6 text-base leading-[1.6] text-ink-soft">
                  Good first candidates are frequent and painful, with a clear owner and real examples we can test on.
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
              label="How we work"
              lead="We measure today's baseline first, then the same measures after the change. The numbers decide what to build next."
              title="Prove the result before you expand."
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
                        <h3 className="type-title">{step.title}</h3>
                        <p className="mt-2 max-w-[54ch] text-base leading-[1.6] text-muted-foreground">
                          {step.description}
                        </p>
                      </div>
                    </div>
                    <p className="pl-14 text-lg leading-[1.3] font-medium tracking-[-0.015em] text-ink md:col-span-4 md:border-l md:border-line md:pl-6 md:text-[1.375rem] md:leading-[1.25] md:tracking-[-0.02em]">
                      {step.decision}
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
                <p className="side-label text-on-ink-muted">Workflow pilot</p>
                <h2 className="mt-5 max-w-[17ch] type-chapter">
                  Start with one workflow.
                </h2>
                <p className="mt-6 max-w-[50ch] text-base leading-[1.6] text-on-ink-muted">
                  You don&apos;t need a company-wide AI programme to find out
                  whether a workflow is worth changing. A workflow pilot takes
                  one high-cost process, measures how it runs today, redesigns
                  it, and tests a working version on your representative cases.
                </p>
              </div>
              <p className="border-t border-on-ink pt-5 text-[clamp(1.375rem,2.3vw,2rem)] leading-[1.2] font-medium tracking-[-0.02em] text-on-ink md:col-span-5 md:col-start-8 md:row-span-2 md:self-end">
                Typically 4–6 weeks, depending on scope, data, and approvals. It
                ends with a go or <span className="whitespace-nowrap">no-go</span>{" "}
                and a scoped plan for production.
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
                  How a workflow pilot works
                </TrackedAnchor>
              </div>
            </div>
            <ul className="mt-14 grid gap-x-6 gap-y-3 border-t border-ink-line pt-8 text-[0.9375rem] leading-[1.6] text-on-ink-muted md:grid-cols-2 lg:mt-16">
              {pilotScope.map((item) => (
                <li className="border-b border-ink-line pb-3" key={item}>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-10 border-t border-ink-line pt-6">
              <p className="operational-label text-on-ink-muted">
                Run it in your approved AI environment
              </p>
              <PlatformLogoStrip marks={false} tone="inverse" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-anchor bg-canvas" id="estimate">
        <div className="section-shell">
          <div className="atlas-section">
            <SectionHead
              label="Workflow opportunity estimate"
              lead="Three inputs show how much team capacity a well-suited workflow could return each year."
              title="Put a number on the opportunity."
            />
            <div className="grid md:grid-cols-12 md:gap-6">
              <p className="mt-4 operational-label text-muted-foreground md:col-span-9 md:col-start-4">
                No contact details required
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
            <SectionHead label="Before we start" title="Common questions." />
            <div className="mt-10 grid md:grid-cols-12 md:gap-6">
              <div className="border-t border-line-strong md:col-span-9 md:col-start-4">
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
          </div>
        </div>
      </section>

      <section className="section-anchor" id="discuss">
        <div className="section-shell">
          <div className="atlas-section grid gap-12 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-5 md:pr-8">
              <p className="side-label">Get in touch</p>
              <h2 className="mt-5 max-w-[14ch] type-chapter">
                Where is manual work limiting your team&apos;s capacity?
              </h2>
              <p className="mt-6 max-w-[42ch] text-base leading-[1.6] text-muted-foreground">
                Tell us how it runs today, who owns it, and what a better result looks like. A few real examples are enough to see where AI or software can help.
              </p>
              <p className="mt-10 border-t border-line pt-5 text-sm leading-[1.5] font-medium text-ink-soft">
                One workflow. One baseline. One measurable result.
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
