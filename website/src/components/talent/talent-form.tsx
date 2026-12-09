"use client"

import {
  useCallback,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react"

import { useLocale, useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { trackLandingEvent } from "@/lib/analytics"
import {
  normalizeTalentForm,
  talentFormLimits,
  validateTalentForm,
  type TalentFormErrors,
  type TalentFormValues,
} from "@/lib/talent-form"

const initialValues: TalentFormValues = { email: "", company: "", role: "" }

export function TalentForm({ endpoint }: { endpoint: string | null }) {
  const t = useTranslations("talent")
  const tForms = useTranslations("forms")
  const tCommon = useTranslations("common")
  const locale = useLocale()
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState<TalentFormErrors>({})
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const hasStarted = useRef(false)
  const websiteRef = useRef<HTMLInputElement>(null)
  const statusId = useId()
  const emailId = useId()
  const emailErrorId = `${emailId}-error`
  const companyId = useId()
  const roleId = useId()
  const roleErrorId = `${roleId}-error`

  const handleFocus = useCallback(() => {
    if (!hasStarted.current) {
      hasStarted.current = true
      trackLandingEvent("form_start", { location: "talent_page" })
    }
  }, [])

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const field = event.target.name as keyof TalentFormValues
      const nextValue = event.target.value

      setValues((current) => ({ ...current, [field]: nextValue }))
      setErrors((current) => ({ ...current, [field]: undefined }))
      setSubmitError(null)
    },
    []
  )

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      const nextErrors = validateTalentForm(values, {
        emailRequired: tForms("errors.emailRequired"),
        emailInvalid: tForms("errors.emailInvalid"),
        roleRequired: t("form.roleRequired"),
      })

      if (Object.keys(nextErrors).length > 0) {
        setErrors(nextErrors)
        trackLandingEvent("validation_error", {
          count: Object.keys(nextErrors).length,
          location: "talent_page",
        })
        document
          .getElementById(nextErrors.email ? emailId : roleId)
          ?.focus()
        return
      }

      if (!endpoint) {
        setSubmitError(tForms("notConnected"))
        trackLandingEvent("submit_failure", {
          location: "talent_page",
          reason: "not_configured",
        })
        return
      }

      setIsSubmitting(true)
      setSubmitError(null)

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...normalizeTalentForm(values),
            website: websiteRef.current?.value ?? "",
            locale,
          }),
        })

        if (!response.ok) {
          throw new Error("Submission failed")
        }

        setIsComplete(true)
        trackLandingEvent("submit_success", { location: "talent_page" })
      } catch {
        setSubmitError(tForms("submitFailed"))
        trackLandingEvent("submit_failure", {
          location: "talent_page",
          reason: "request_failed",
        })
      } finally {
        setIsSubmitting(false)
      }
    },
    [emailId, endpoint, locale, roleId, t, tForms, values]
  )

  if (isComplete) {
    return (
      <p
        aria-live="polite"
        className="type-title py-2"
        role="status"
        tabIndex={-1}
      >
        {t("form.success")}
      </p>
    )
  }

  return (
    <form
      aria-describedby={!endpoint ? statusId : undefined}
      className="flex flex-col gap-6"
      noValidate
      onFocus={handleFocus}
      onSubmit={handleSubmit}
    >
      <input
        aria-hidden="true"
        autoComplete="off"
        className="hidden"
        name="website"
        ref={websiteRef}
        tabIndex={-1}
        type="text"
      />

      {!endpoint ? (
        <p
          className="border border-dashed border-line-strong bg-surface-muted p-4 text-sm leading-6 text-muted-foreground"
          id={statusId}
        >
          {tForms("previewOnly")}
        </p>
      ) : null}

      <FieldGroup className="grid gap-6 sm:grid-cols-2">
        <Field data-invalid={Boolean(errors.email) || undefined}>
          <FieldLabel htmlFor={emailId}>{t("form.email")}</FieldLabel>
          <Input
            aria-describedby={errors.email ? emailErrorId : undefined}
            aria-invalid={Boolean(errors.email)}
            autoComplete="email"
            id={emailId}
            inputMode="email"
            maxLength={talentFormLimits.email}
            name="email"
            onChange={handleChange}
            required
            type="email"
            value={values.email}
          />
          <FieldError id={emailErrorId}>{errors.email}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor={companyId}>
            {t("form.company")}{" "}
            <span className="font-normal text-muted-foreground">
              {tForms("optional")}
            </span>
          </FieldLabel>
          <Input
            autoComplete="organization"
            id={companyId}
            maxLength={talentFormLimits.company}
            name="company"
            onChange={handleChange}
            value={values.company}
          />
        </Field>

        <Field
          className="sm:col-span-2"
          data-invalid={Boolean(errors.role) || undefined}
        >
          <FieldLabel htmlFor={roleId}>{t("form.role")}</FieldLabel>
          <Textarea
            aria-describedby={errors.role ? roleErrorId : undefined}
            aria-invalid={Boolean(errors.role)}
            className="min-h-24"
            id={roleId}
            maxLength={talentFormLimits.role}
            name="role"
            onChange={handleChange}
            required
            value={values.role}
          />
          <FieldError id={roleErrorId}>{errors.role}</FieldError>
        </Field>
      </FieldGroup>

      {submitError ? (
        <p className="text-sm leading-6 text-destructive" role="alert">
          {submitError}
        </p>
      ) : null}

      <Button
        className="w-full sm:w-fit"
        disabled={isSubmitting}
        size="cta"
        type="submit"
      >
        {isSubmitting ? (
          <>
            <Spinner data-icon="inline-start" />
            {tCommon("sending")}
          </>
        ) : (
          t("cta")
        )}
      </Button>
    </form>
  )
}
