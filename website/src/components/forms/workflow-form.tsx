"use client"

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react"

import { TrackedAnchor } from "@/components/site/tracked-anchor"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { trackLandingEvent } from "@/lib/analytics"
import { readAttribution } from "@/lib/attribution"
import {
  normalizeWorkflowForm,
  validateWorkflowForm,
  type PracticeInterest,
  type WorkflowFormErrors,
  type WorkflowFormValues,
} from "@/lib/workflow-form"

const initialValues: WorkflowFormValues = {
  email: "",
  workflow: "",
  organization: "",
  role: "",
  practiceInterest: "general",
}

type WorkflowFormProps = {
  contactEmail: string | null
  formEndpoint: string | null
  initialPracticeInterest?: PracticeInterest
  schedulingUrl: string | null
}

export function WorkflowForm({
  contactEmail,
  formEndpoint,
  initialPracticeInterest = "general",
  schedulingUrl,
}: WorkflowFormProps) {
  const [values, setValues] = useState<WorkflowFormValues>(() => ({
    ...initialValues,
    practiceInterest: initialPracticeInterest,
  }))
  const [errors, setErrors] = useState<WorkflowFormErrors>({})
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const hasStarted = useRef(false)
  const websiteRef = useRef<HTMLInputElement>(null)
  const statusId = useId()
  const emailId = useId()
  const emailErrorId = `${emailId}-error`
  const workflowId = useId()
  const workflowDescriptionId = `${workflowId}-description`
  const workflowErrorId = `${workflowId}-error`

  useEffect(() => {
    const updatePracticeInterest = (event: Event) => {
      const customEvent = event as CustomEvent<PracticeInterest>
      setValues((current) => ({
        ...current,
        practiceInterest: customEvent.detail,
      }))
    }

    window.addEventListener("layers:practice-interest", updatePracticeInterest)

    return () =>
      window.removeEventListener(
        "layers:practice-interest",
        updatePracticeInterest
      )
  }, [])

  const handleFormFocus = useCallback(() => {
    if (!hasStarted.current) {
      hasStarted.current = true
      trackLandingEvent("form_start")
    }
  }, [])

  const handleInputChange = useCallback(
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const field = event.target.name as keyof WorkflowFormValues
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
      const nextErrors = validateWorkflowForm(values)

      if (Object.keys(nextErrors).length > 0) {
        setErrors(nextErrors)
        trackLandingEvent("validation_error", {
          count: Object.keys(nextErrors).length,
        })
        const firstInvalidField = Object.keys(nextErrors)[0]
        const firstInvalidId =
          firstInvalidField === "email" ? emailId : workflowId
        document.getElementById(firstInvalidId)?.focus()
        return
      }

      if (!formEndpoint) {
        setSubmitError(
          "This preview form is not connected, so nothing was sent."
        )
        trackLandingEvent("submit_failure", { reason: "not_configured" })
        return
      }

      setIsSubmitting(true)
      setSubmitError(null)

      try {
        const response = await fetch(formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...normalizeWorkflowForm(values),
            attribution: readAttribution(
              window.location.pathname,
              window.location.search
            ),
            website: websiteRef.current?.value ?? "",
          }),
        })

        if (!response.ok) {
          throw new Error("Submission failed")
        }

        setIsComplete(true)
        trackLandingEvent("submit_success", {
          practiceInterest: values.practiceInterest,
        })
      } catch {
        setSubmitError(
          "We couldn’t send your details. Check them and try again."
        )
        trackLandingEvent("submit_failure", { reason: "request_failed" })
      } finally {
        setIsSubmitting(false)
      }
    },
    [emailId, formEndpoint, values, workflowId]
  )

  if (isComplete) {
    return (
      <div
        aria-live="polite"
        className="flex min-h-[28rem] flex-col items-start justify-center gap-6 p-6 sm:p-10"
        role="status"
      >
        <p className="max-w-[52ch] text-xl leading-8 font-semibold">
          Thanks. We have the details. {schedulingUrl
            ? "Choose a time. We’ll review them before we meet."
            : "We’ll review them and get back to you."}
        </p>
        {schedulingUrl ? (
          <TrackedAnchor
            className={buttonVariants({ variant: "outline", size: "cta" })}
            eventName="scheduling_click"
            href={schedulingUrl}
          >
            Schedule a conversation
          </TrackedAnchor>
        ) : null}
      </div>
    )
  }

  return (
    <form
      aria-describedby={!formEndpoint ? statusId : undefined}
      className="flex flex-col gap-7 p-6 sm:p-9 lg:p-12"
      noValidate
      onFocus={handleFormFocus}
      onSubmit={handleSubmit}
    >
      <input
        name="practiceInterest"
        type="hidden"
        value={values.practiceInterest}
      />
      <input
        aria-hidden="true"
        autoComplete="off"
        className="hidden"
        name="website"
        ref={websiteRef}
        tabIndex={-1}
        type="text"
      />

      {!formEndpoint ? (
        <p
          className="border border-dashed border-line-strong bg-surface-muted p-4 text-sm leading-6 text-muted-foreground"
          id={statusId}
        >
          Preview only: this form is not connected yet, so it cannot send your
          details.
          {contactEmail ? (
            <>
              {" "}You can instead email{" "}
              <a className="font-semibold underline underline-offset-4" href={`mailto:${contactEmail}`}>
                {contactEmail}
              </a>
              .
            </>
          ) : null}
        </p>
      ) : null}

      <FieldGroup className="grid gap-6 sm:grid-cols-2">
        <Field className="sm:col-span-2" data-invalid={Boolean(errors.email) || undefined}>
          <FieldLabel htmlFor={emailId}>Work email</FieldLabel>
          <Input
            aria-describedby={errors.email ? emailErrorId : undefined}
            aria-invalid={Boolean(errors.email)}
            autoComplete="email"
            id={emailId}
            inputMode="email"
            name="email"
            onChange={handleInputChange}
            required
            type="email"
            value={values.email}
          />
          <FieldError id={emailErrorId}>{errors.email}</FieldError>
        </Field>

        <Field className="sm:col-span-2" data-invalid={Boolean(errors.workflow) || undefined}>
          <FieldLabel htmlFor={workflowId}>Workflow</FieldLabel>
          <FieldDescription id={workflowDescriptionId}>
            What keeps repeating, and where do people lose time? Tell us what a
            good result looks like.
          </FieldDescription>
          <Textarea
            aria-describedby={
              errors.workflow
                ? `${workflowDescriptionId} ${workflowErrorId}`
                : workflowDescriptionId
            }
            aria-invalid={Boolean(errors.workflow)}
            id={workflowId}
            name="workflow"
            onChange={handleInputChange}
            required
            value={values.workflow}
          />
          <FieldError id={workflowErrorId}>{errors.workflow}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor="organization">Organization <span className="font-normal text-muted-foreground">(optional)</span></FieldLabel>
          <Input
            autoComplete="organization"
            id="organization"
            name="organization"
            onChange={handleInputChange}
            value={values.organization}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="role">Role <span className="font-normal text-muted-foreground">(optional)</span></FieldLabel>
          <Input
            autoComplete="organization-title"
            id="role"
            name="role"
            onChange={handleInputChange}
            value={values.role}
          />
        </Field>
      </FieldGroup>

      {submitError ? (
        <p className="text-sm leading-6 text-destructive" role="alert">
          {submitError}
        </p>
      ) : null}

      <p className="max-w-[58ch] text-xs leading-5 text-muted-foreground">
        By sending this form, you authorize us to review your details and
        respond to your inquiry. See our {" "}
        <a
          className="font-semibold text-foreground underline underline-offset-4 py-[15px]"
          href="/privacy"
        >
          Privacy Notice
        </a>
        .
      </p>

      <Button
        className="w-full sm:w-fit"
        disabled={isSubmitting}
        size="cta"
        type="submit"
      >
        {isSubmitting ? (
          <>
            <Spinner data-icon="inline-start" />
            Sending…
          </>
        ) : (
          <>
            Send the details
          </>
        )}
      </Button>
    </form>
  )
}
