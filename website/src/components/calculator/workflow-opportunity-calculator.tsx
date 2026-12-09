"use client"

import {
  useCallback,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react"

import { useLocale, useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Spinner } from "@/components/ui/spinner"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group"
import { formattingTags, type Locale } from "@/i18n/config"
import { localizeHref } from "@/i18n/href"
import { trackLandingEvent } from "@/lib/analytics"
import {
  CAPACITY_RETURN_SCENARIOS,
  calculateWorkflowOpportunity,
  type CapacityReturnPercent,
  DEFAULT_CAPACITY_RETURN_PERCENT,
  getCapacityReturnScenario,
  HOURS_PER_WORKWEEK,
  isCapacityReturnPercent,
  WORKING_WEEKS_PER_YEAR,
} from "@/lib/workflow-opportunity"

const currencies = ["USD", "EUR", "GBP"] as const

type Currency = (typeof currencies)[number]

function numberFromInput(value: string) {
  if (value === "") {
    return 0
  }

  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

type WorkflowOpportunityCalculatorProps = {
  emailEndpoint: string | null
}

export function WorkflowOpportunityCalculator({
  emailEndpoint,
}: WorkflowOpportunityCalculatorProps) {
  const t = useTranslations("calculator")
  const tCommon = useTranslations("common")
  const locale = useLocale() as Locale
  const formatTag = formattingTags[locale]
  const peopleId = useId()
  const hoursId = useId()
  const costId = useId()
  const emailPanelId = useId()
  const estimateNameId = useId()
  const estimateEmailId = useId()
  const estimateConsentId = useId()
  const started = useRef(false)
  const [currency, setCurrency] = useState<Currency>("USD")
  const [people, setPeople] = useState(12)
  const [hoursPerPersonPerWeek, setHoursPerPersonPerWeek] = useState(15)
  const [annualEmploymentCost, setAnnualEmploymentCost] = useState(80_000)
  const [capacityReturnPercent, setCapacityReturnPercent] =
    useState<CapacityReturnPercent>(DEFAULT_CAPACITY_RETURN_PERCENT)
  const [showEmailForm, setShowEmailForm] = useState(false)
  const [emailConsent, setEmailConsent] = useState(true)
  const [emailStatus, setEmailStatus] = useState<string | null>(null)
  const [isEmailSending, setIsEmailSending] = useState(false)
  const [emailSent, setEmailSent] = useState(false)

  const markStarted = useCallback(() => {
    if (started.current) {
      return
    }

    started.current = true
    trackLandingEvent("calculator_start")
  }, [])

  const result = useMemo(
    () =>
      calculateWorkflowOpportunity({
        people,
        hoursPerPersonPerWeek,
        annualEmploymentCost,
        capacityReturnPercent,
      }),
    [annualEmploymentCost, capacityReturnPercent, hoursPerPersonPerWeek, people]
  )
  const selectedScenario = getCapacityReturnScenario(capacityReturnPercent)

  const currencyFormatter = useMemo(
    () =>
      new Intl.NumberFormat(formatTag, {
        currency,
        maximumFractionDigits: 0,
        style: "currency",
      }),
    [currency, formatTag]
  )
  const wholeNumberFormatter = useMemo(
    () => new Intl.NumberFormat(formatTag, { maximumFractionDigits: 0 }),
    [formatTag]
  )
  const handleCurrencyChange = useCallback(
    (values: string[]) => {
      const nextCurrency = values[0]

      if (currencies.includes(nextCurrency as Currency)) {
        markStarted()
        setCurrency(nextCurrency as Currency)
      }
    },
    [markStarted]
  )

  const handlePeopleChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      markStarted()
      setPeople(numberFromInput(event.target.value))
    },
    [markStarted]
  )

  const handleHoursChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      markStarted()
      setHoursPerPersonPerWeek(numberFromInput(event.target.value))
    },
    [markStarted]
  )

  const handleCostChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      markStarted()
      setAnnualEmploymentCost(numberFromInput(event.target.value))
    },
    [markStarted]
  )

  const handleCapacityReturnChange = useCallback(
    (values: string[]) => {
      const nextPercent = Number(values[0])

      if (isCapacityReturnPercent(nextPercent)) {
        markStarted()
        setCapacityReturnPercent(nextPercent)
      }
    },
    [markStarted]
  )

  const handleEmailReveal = useCallback(() => {
    setShowEmailForm(true)
    trackLandingEvent("cta_click", { location: "calculator_email_reveal" })
  }, [])

  const handleEmailConsentChange = useCallback((checked: boolean) => {
    setEmailConsent(checked)
    setEmailStatus(null)
  }, [])

  const handleEmailSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()

      if (!emailConsent) {
        return
      }

      if (!emailEndpoint) {
        setEmailStatus(t("emailNotConnected"))
        trackLandingEvent("submit_failure", { reason: "not_configured" })
        return
      }

      const formData = new FormData(event.currentTarget)
      setIsEmailSending(true)
      setEmailStatus(null)

      try {
        const response = await fetch(emailEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: String(formData.get("name") ?? ""),
            email: String(formData.get("email") ?? ""),
            website: String(formData.get("website") ?? ""),
            consent: emailConsent,
            currency,
            people,
            hoursPerPersonPerWeek,
            annualEmploymentCost,
            capacityReturnPercent,
            locale,
          }),
        })

        if (!response.ok) {
          throw new Error("Submission failed")
        }

        setEmailSent(true)
        setEmailStatus(t("emailSent"))
        trackLandingEvent("submit_success", { source: "calculator" })
      } catch {
        setEmailStatus(t("emailFailed"))
        trackLandingEvent("submit_failure", { reason: "request_failed" })
      } finally {
        setIsEmailSending(false)
      }
    },
    [
      annualEmploymentCost,
      capacityReturnPercent,
      currency,
      emailConsent,
      emailEndpoint,
      hoursPerPersonPerWeek,
      locale,
      people,
      t,
    ]
  )

  return (
    <div className="grid md:grid-cols-12">
      <div className="border-b border-line p-6 sm:p-9 md:col-span-5 md:border-r md:border-b-0 lg:p-12">
        <div>
          <p className="operational-label text-muted-foreground">{t("currentLabel")}</p>
          <h3 className="mt-4 max-w-[18ch] font-editorial text-[1.75rem] leading-[1.15] font-normal tracking-[-0.01em]">
            {t("currentTitle")}
          </h3>
        </div>

        <FieldGroup className="mt-10 gap-7">
          <FieldSet>
            <FieldLegend variant="label">{t("currency")}</FieldLegend>
            <ToggleGroup
              aria-label={t("currency")}
              className="w-full"
              onValueChange={handleCurrencyChange}
              spacing={0}
              value={[currency]}
              variant="outline"
            >
              {currencies.map((option) => (
                <ToggleGroupItem className="h-11 flex-1" key={option} value={option}>
                  {option}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </FieldSet>

          <Field>
            <FieldLabel htmlFor={peopleId}>{t("people")}</FieldLabel>
            <Input
              id={peopleId}
              max={500}
              min={1}
              onChange={handlePeopleChange}
              type="number"
              value={people}
            />
            <FieldDescription>
              {t("peopleHint")}
            </FieldDescription>
          </Field>

          <Field>
            <FieldLabel htmlFor={hoursId}>{t("hours")}</FieldLabel>
            <Input
              id={hoursId}
              max={40}
              min={0.5}
              onChange={handleHoursChange}
              step={0.5}
              type="number"
              value={hoursPerPersonPerWeek}
            />
            <FieldDescription>
              {t("hoursHint")}
            </FieldDescription>
          </Field>

          <Field>
            <FieldLabel htmlFor={costId}>
              {t("cost", { currency })}
            </FieldLabel>
            <Input
              id={costId}
              max={1_000_000}
              min={0}
              onChange={handleCostChange}
              step={5_000}
              type="number"
              value={annualEmploymentCost}
            />
            <FieldDescription>
              {t("costHint")}
            </FieldDescription>
          </Field>

          <FieldSet>
            <FieldLegend variant="label">{t("scenarioLegend")}</FieldLegend>
            <ToggleGroup
              aria-label={t("scenarioAria")}
              className="w-full"
              onValueChange={handleCapacityReturnChange}
              spacing={1}
              value={[String(capacityReturnPercent)]}
              variant="outline"
            >
              {CAPACITY_RETURN_SCENARIOS.map((scenario) => (
                <ToggleGroupItem
                  className="h-auto min-w-0 flex-1 flex-col gap-0.5 px-1.5 py-2 text-xs"
                  key={scenario.percent}
                  value={String(scenario.percent)}
                >
                  <span>{t(`scenarios.${scenario.key}.label` as const)}</span>
                  <span className="text-xs tabular-nums">
                    {scenario.percent}%
                  </span>
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
            <FieldDescription>
              {t("scenarioHint")}
            </FieldDescription>
          </FieldSet>
        </FieldGroup>
      </div>

      <div className="flex flex-col justify-between p-6 sm:p-9 md:col-span-7 lg:p-12">
        <div>
          <p className="operational-label text-muted-foreground">{t("resultLabel")}</p>
          <p className="mt-8 text-sm leading-6 text-muted-foreground">
            {t("annualValue")}
          </p>
          <output className="mt-2 block type-figure text-signal-strong text-[clamp(3.25rem,6.5vw,6rem)]">
            {currencyFormatter.format(result.returnedCapacityValue)}
          </output>
          <p className="mt-7 max-w-[38ch] text-lg leading-8 text-muted-foreground">
            {t("hoursMoved", {
              hours: wholeNumberFormatter.format(result.returnedHours),
            })}
          </p>

          <dl className="mt-10 grid gap-x-6 tabular-nums sm:grid-cols-3">
            <div className="border-t border-line-strong py-4">
              <dt className="text-xs leading-5 text-muted-foreground">{t("currentValue")}</dt>
              <dd className="mt-2 text-xl font-medium text-foreground">
                {currencyFormatter.format(result.currentAnnualEffortValue)}
              </dd>
            </div>
            <div className="border-t border-line-strong py-4">
              <dt className="text-xs leading-5 text-muted-foreground">{t("hoursReturned")}</dt>
              <dd className="mt-2 text-xl font-medium text-foreground">
                {wholeNumberFormatter.format(result.returnedHours)}
              </dd>
            </div>
            <div className="border-t border-line-strong py-4">
              <dt className="text-xs leading-5 text-muted-foreground">{t("weeksReturned")}</dt>
              <dd className="mt-2 text-xl font-medium text-foreground">
                {wholeNumberFormatter.format(result.returnedHours / HOURS_PER_WORKWEEK)}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-14">
          <Separator className="bg-line" />
          <p className="mt-7 max-w-[48ch] text-sm leading-6 text-muted-foreground">
            {t("disclaimer")}
          </p>
          <p className="mt-3 max-w-[54ch] text-xs leading-5 text-muted-foreground">
            {t("scenarioNote", {
              scenario: t(`scenarios.${selectedScenario.key}.inline` as const),
              percent: capacityReturnPercent,
            })}
          </p>
          <p className="mt-3 text-xs leading-5 text-muted-foreground">
            {t("method", {
              people,
              hours: hoursPerPersonPerWeek,
              workweek: HOURS_PER_WORKWEEK,
              cost: currencyFormatter.format(annualEmploymentCost),
              percent: capacityReturnPercent,
              weeks: WORKING_WEEKS_PER_YEAR,
            })}
          </p>
          {showEmailForm ? (
            <form
              className="mt-8 border-t border-line pt-8"
              id={emailPanelId}
              onSubmit={handleEmailSubmit}
            >
              <input
                aria-hidden="true"
                autoComplete="off"
                className="hidden"
                name="website"
                tabIndex={-1}
                type="text"
              />
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h4 className="text-xl font-semibold tracking-[-0.025em]">
                    {t("copyTitle")}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {t("copyBody")}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground">
                  {t("noPaywall")}
                </span>
              </div>

              <FieldGroup className="mt-7 grid gap-5 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor={estimateNameId}>
                    {t("name")}{" "}
                    <span className="font-normal">{t("optional")}</span>
                  </FieldLabel>
                  <Input
                    autoComplete="name"
                    id={estimateNameId}
                    name="name"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor={estimateEmailId}>
                    {t("emailLabel")}
                  </FieldLabel>
                  <Input
                    autoComplete="email"
                    id={estimateEmailId}
                    inputMode="email"
                    name="email"
                    required
                    type="email"
                  />
                </Field>
              </FieldGroup>

              <Field className="mt-6" orientation="horizontal">
                <Checkbox
                  checked={emailConsent}
                  id={estimateConsentId}
                  onCheckedChange={handleEmailConsentChange}
                />
                <FieldLabel
                  className="max-w-[58ch] text-sm leading-6"
                  htmlFor={estimateConsentId}
                >
                  {t("emailConsent")}
                </FieldLabel>
              </Field>

              <p className="mt-4 max-w-[58ch] text-xs leading-5 text-muted-foreground">
                {t.rich("privacy", {
                  link: (chunks) => (
                    <a
                      className="font-semibold underline underline-offset-4"
                      href={localizeHref("/privacy", locale)}
                    >
                      {chunks}
                    </a>
                  ),
                })}
              </p>

              {emailStatus ? (
                <p
                  className="mt-5 text-sm leading-6 text-muted-foreground"
                  role={emailSent ? "status" : "alert"}
                >
                  {emailStatus}
                </p>
              ) : null}

              <Button
                className="mt-7 w-full sm:w-fit"
                disabled={!emailConsent || isEmailSending || emailSent}
                size="cta"
                type="submit"
              >
                {isEmailSending ? (
                  <>
                    <Spinner data-icon="inline-start" />
                    {tCommon("sending")}
                  </>
                ) : emailSent ? (
                  t("estimateSent")
                ) : (
                  <>
                    {t("sendEstimate")}
                  </>
                )}
              </Button>
            </form>
          ) : (
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[34ch] text-sm leading-6 text-muted-foreground">
                {t("keepNote")}
              </p>
              <Button
                aria-controls={emailPanelId}
                aria-expanded={false}
                onClick={handleEmailReveal}
                size="cta"
                type="button"
                variant="outline"
              >
                {t("reveal")}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
