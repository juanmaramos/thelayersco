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
  {
    number: "01",
    name: "Skill",
    description:
      "Package the methodology, templates, examples, and review rules as a reusable skill inside an approved AI workspace.",
  },
  {
    number: "02",
    name: "Plugin",
    description:
      "Connect the skill to the approved files and systems it needs. Calculations, permissions, and other exact steps run in deterministic software.",
  },
  {
    number: "03",
    name: "Application",
    description:
      "Build dedicated software only when several teams need shared queues, persistent records, complex permissions, or external access.",
  },
] as const

const workflowExamples = [
  {
    name: "Analysis to client deliverable",
    description:
      "Verify calculations, draft the report, build the presentation, and prepare the review notes.",
  },
  {
    name: "Research to evidence pack",
    description:
      "Work from approved sources, structure the findings, preserve citations, and flag missing evidence.",
  },
  {
    name: "Proposal and RFP production",
    description:
      "Apply approved methodology, assemble the response, check the requirements, and send commercial decisions to the owner.",
  },
  {
    name: "Recurring reporting",
    description:
      "Reconcile inputs, calculate the measures, draft the commentary, and flag changes that need review.",
  },
] as const

const deliverables = [
  "The workflow, owner, and success measure documented",
  "A tested, client-owned skill, plugin, or application package",
  "Source code for calculations, validation, and integrations",
  "Only the system connections the workflow needs",
  "Representative test cases and acceptance criteria",
  "Human review and escalation rules",
  "Decision log, source ownership, and freshness expectations",
  "Release history and a named internal maintainer",
  "Versioned documentation and operating instructions",
] as const

const launchSteps = [
  {
    number: "01",
    name: "Frame the outcome",
    description:
      "Choose one workstream, name the business result, and record the current measure.",
  },
  {
    number: "02",
    name: "Discover the work",
    description:
      "Map the decisions, exceptions, data, tools, risks, and judgment hidden inside real cases.",
  },
  {
    number: "03",
    name: "Redesign and build",
    description:
      "Redesign the sequence, then build the chosen skill, plugin, or application with its checks, permissions, and review points.",
  },
  {
    number: "04",
    name: "Prove and transfer",
    description:
      "Test representative and edge cases, measure the result, train the owner, and transfer the complete package.",
  },
] as const

const faqItems = [
  {
    question: "Do we need to replace our existing tools?",
    answer:
      "No, not by default. We build inside the tools your team has approved and connect only the files, systems, and actions the workflow needs. We recommend a new application only when the existing environment cannot run the work reliably.",
  },
  {
    question: "How long does a pilot take?",
    answer:
      "4–6 weeks on your real cases. It ends with a clear go or no-go for production. Where it lands in that range depends on the workflow, data, integrations, and approvals.",
  },
  {
    question: "Is a skill reliable enough for real work?",
    answer:
      "Yes, when its role is clearly bounded and tested. The skill carries the methodology, examples, templates, and review instructions. Deterministic software handles calculations, validation, permissions, and other hard rules. We test both against representative cases before handover.",
  },
  {
    question: "When does this need a full application?",
    answer:
      "We recommend a dedicated application when several teams share a queue, the workflow must preserve state between runs, permissions are complex, or external users need access. Otherwise, a skill or plugin is the faster first build.",
  },
  {
    question: "Are we tied to one model?",
    answer:
      "No. Run it in your approved AI environment. Important instructions, tests, decision rules, and data boundaries stay documented so they can move where the target environment supports them.",
  },
  {
    question: "Who owns the skills, plugins, and code?",
    answer:
      "You own the client-specific package: skills, plugins, configurations, source code, tests, decision log, release history, and documentation. A named internal maintainer owns the operating handover. Third-party platforms and open-source components remain governed by their existing terms and licenses.",
  },
  {
    question: "How do you work with IT, security, and compliance?",
    answer:
      "The business owner remains accountable for the workflow. With your technical teams, we agree the data boundary, access, controls, and risk review before production. The scrutiny matches the risk.",
  },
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
  return (
    <main id="main-content">
      <section className="section-anchor" id="top">
        <div className="section-shell pt-12 pb-20 md:pt-16 lg:pt-20 lg:pb-28">
          <p className="side-label">Workflow pilot by Layers</p>
          <div className="mt-6 grid gap-x-6 gap-y-10 md:grid-cols-12">
            <h1 className="max-w-[14ch] type-display md:col-span-8">
              Turn one repeatable workstream into a working AI skill or plugin.
            </h1>
            <div className="md:col-span-4 md:self-end">
              <p className="max-w-[40ch] text-lg leading-[1.6] text-ink-soft">
                We map how the work runs today, remove unnecessary steps, and
                define what AI prepares, what software checks, and what stays
                with your experts.
              </p>
              <p className="mt-5 max-w-[40ch] text-base leading-[1.6] text-muted-foreground">
                Then we build the smallest reliable solution in the AI
                environment your team already uses. A dedicated application is
                the next step only when the work requires one.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-x-6 gap-y-8 border-t border-ink pt-6 md:grid-cols-12 lg:mt-16">
            <p className={cn(statementClass, "max-w-[34ch] text-ink md:col-span-8")}>
              A pilot takes 4–6 weeks on your real cases and ends with a clear
              go or <span className="whitespace-nowrap">no-go</span> for production.
            </p>
            <div className="md:col-span-4">
              <TrackedAnchor
                className={cn(buttonVariants({ size: "cta" }))}
                eventName="cta_click"
                eventProperties={{ location: "workflow_launch_hero" }}
                href="#discuss"
              >
                Discuss one workflow
              </TrackedAnchor>
            </div>
          </div>

          <div className="mt-12 border-t border-line pt-6 lg:mt-16">
            <p className="max-w-[72ch] operational-label text-muted-foreground">
              Run it in your approved AI environment. Examples include Claude,
              ChatGPT, Codex, Gemini, Microsoft Copilot, and internal assistants.
            </p>
            <PlatformLogoStrip />
          </div>
        </div>
      </section>

      <section className="section-anchor bg-canvas" id="current-work">
        <div className="section-shell">
          <div className="atlas-section">
            <SectionHead
              label="Process before platform"
              title="Fix the flow before adding AI."
            />
            <div className="mt-12 grid md:grid-cols-12 md:gap-6 lg:mt-16">
              <div className="grid gap-y-6 border-t border-ink py-7 md:col-span-9 md:col-start-4 md:grid-cols-9 md:gap-x-6">
                <p className="max-w-[54ch] text-base leading-[1.6] text-muted-foreground md:col-span-5">
                  Process maps rarely show the email threads, spreadsheet fixes,
                  judgment calls, and local workarounds that keep delivery moving.
                  We work alongside an internal process champion and the people
                  who run it, following real cases from request to approved output.
                </p>
                <p className="text-lg leading-[1.45] font-medium tracking-[-0.01em] text-ink md:col-span-4 md:border-l md:border-line md:pl-6">
                  The mapping is brief and practical. It shows what should change,
                  what must stay under human control, and the fastest reliable way
                  to put the new flow into use.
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
                Use what you already have
              </p>
              <h2 className="mt-5 max-w-[16ch] type-chapter">
                Start with the simplest system that can run the work.
              </h2>
            </div>
            <p
              className={cn(
                statementClass,
                "border-t border-on-ink pt-5 text-on-ink md:col-span-5 md:col-start-8 md:self-end"
              )}
            >
              Some workflows need a new application. Many do not. We make that
              decision from the work itself.
            </p>
          </div>

          <ol className="mt-14 grid gap-x-6 gap-y-8 border-t border-ink-line pt-8 md:grid-cols-3 lg:mt-16">
            {buildOptions.map((option) => (
              <li key={option.number}>
                <h3 className="type-title">{option.name}</h3>
                <p className="mt-1.5 max-w-[40ch] text-[0.9375rem] leading-[1.6] text-on-ink-muted">
                  {option.description}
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
              label="One workflow in familiar tools"
              title="Production moves. Judgment stays with experts."
            />
            <div className="mt-12 grid md:grid-cols-12 md:gap-6 lg:mt-16">
              <dl className="grid gap-y-6 border-t border-ink py-7 md:col-span-9 md:col-start-4 md:grid-cols-9 md:gap-x-6">
                <div className="md:col-span-4">
                  <dt className="operational-label text-muted-foreground">Today</dt>
                  <dd className="mt-3 max-w-[44ch] text-base leading-[1.6] text-muted-foreground">
                    Analysts rerun calculations, rebuild documents, format decks,
                    and trace the latest version through review.
                  </dd>
                </div>
                <div className="border-t border-line pt-6 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-6">
                  <dt className="operational-label text-ink">After the pilot</dt>
                  <dd className="mt-3 text-lg leading-[1.3] font-medium tracking-[-0.015em] text-ink md:text-[1.375rem] md:leading-[1.25] md:tracking-[-0.02em]">
                    The workflow prepares the package, records each check, and
                    brings experts only the exceptions and final decisions.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="section-anchor bg-canvas" id="workstreams">
        <div className="section-shell">
          <div className="atlas-section">
            <SectionHead
              label="Good first workstreams"
              lead="A strong first workstream is frequent and painful, has a known output and clear owner, includes representative examples, and can receive a quick human review."
              title="Start where experts rebuild the same output every time."
            />
            <div className="mt-12 grid md:grid-cols-12 md:gap-6 lg:mt-16">
              <ul className="md:col-span-9 md:col-start-4">
                {workflowExamples.map((example) => (
                  <li
                    className="grid gap-2 border-t border-line py-6 first:border-ink md:grid-cols-9 md:gap-6"
                    key={example.name}
                  >
                    <h3 className="type-title md:col-span-3">{example.name}</h3>
                    <p className="max-w-[58ch] text-base leading-[1.6] text-muted-foreground md:col-span-6">
                      {example.description}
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
              label="What we deliver"
              title="A workflow your team can inspect, run, and improve."
            />
            <div className="mt-12 grid gap-12 md:grid-cols-12 md:gap-6 lg:mt-16">
              <div className="min-w-0 md:col-span-5 md:self-start">
                <div className="flex aspect-[480/560] max-w-[30rem] items-center justify-center overflow-hidden bg-ink">
                  <DitherPrint className="shrink-0" name="handover" />
                </div>
              </div>
              <ul className="md:col-span-7 md:pl-6">
                {deliverables.map((deliverable) => (
                  <li
                    className="border-t border-line py-4 type-title first:border-ink"
                    key={deliverable}
                  >
                    {deliverable}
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
              label="Workflow pilot"
              lead="We limit a pilot to one named workstream, one process owner, and one measurable result, then test it on real cases before expanding."
              title="From business result to working system."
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
                      <h3 className="type-title">{step.name}</h3>
                    </div>
                    <p className="max-w-[58ch] pl-14 text-base leading-[1.6] text-muted-foreground md:col-span-6 md:pl-0">
                      {step.description}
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
              label="Before we start"
              title="Questions worth settling up front."
            />
            <div className="mt-10 grid md:grid-cols-12 md:gap-6">
              <div className="border-t border-line-strong md:col-span-9 md:col-start-4">
                <Accordion>
                  {faqItems.map((item, index) => (
                    <AccordionItem
                      key={item.question}
                      value={`workflow-launch-faq-${index + 1}`}
                    >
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
              <p className="side-label">Discuss one workflow</p>
              <h2 className="mt-5 max-w-[14ch] type-chapter">
                Show us what your team rebuilds every time.
              </h2>
              <p className="mt-6 max-w-[42ch] text-base leading-[1.6] text-muted-foreground">
                A few representative inputs and outputs are enough to see
                whether the right first build is a skill, a plugin, or dedicated
                software.
              </p>
              <p className="mt-10 border-t border-line pt-5 text-sm leading-[1.5] font-medium text-ink-soft">
                Start with the work. Then decide what to build.
              </p>
            </div>
            <div className="border-t border-ink bg-surface-raised md:col-span-7">
              <WorkflowForm
                contactEmail={contactEmail}
                formEndpoint={formEndpoint}
                initialPracticeInterest="professional-services"
                schedulingUrl={schedulingUrl}
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
