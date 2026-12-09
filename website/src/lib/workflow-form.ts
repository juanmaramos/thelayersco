export type PracticeInterest =
  | "general"
  | "people-workforce"
  | "professional-services"

export type WorkflowFormValues = {
  email: string
  workflow: string
  organization: string
  role: string
  practiceInterest: PracticeInterest
}

export type WorkflowFormErrors = Partial<
  Record<"email" | "workflow", string>
>

export type WorkflowFormMessages = {
  emailRequired: string
  emailInvalid: string
  workflowRequired: string
}

// English fallback; callers pass the catalog messages for the page language.
export const defaultWorkflowFormMessages: WorkflowFormMessages = {
  emailRequired: "Enter your work email.",
  emailInvalid: "Enter a valid work email.",
  workflowRequired: "Describe the workflow you want to discuss.",
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const isValidEmail = (value: string) => emailPattern.test(value.trim())

export function validateWorkflowForm(
  values: WorkflowFormValues,
  messages: WorkflowFormMessages = defaultWorkflowFormMessages
): WorkflowFormErrors {
  const errors: WorkflowFormErrors = {}

  if (!values.email.trim()) {
    errors.email = messages.emailRequired
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = messages.emailInvalid
  }

  if (!values.workflow.trim()) {
    errors.workflow = messages.workflowRequired
  }

  return errors
}

export function normalizeWorkflowForm(values: WorkflowFormValues) {
  return {
    ...values,
    email: values.email.trim(),
    workflow: values.workflow.trim(),
    organization: values.organization.trim(),
    role: values.role.trim(),
  }
}
