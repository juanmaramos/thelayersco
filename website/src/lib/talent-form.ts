import { isValidEmail } from "@/lib/workflow-form"

export type TalentFormValues = {
  email: string
  company: string
  role: string
}

export type TalentFormErrors = Partial<Record<"email" | "role", string>>

export type TalentFormMessages = {
  emailRequired: string
  emailInvalid: string
  roleRequired: string
}

// Same limits on the page and in /api/talent.
export const talentFormLimits = { email: 254, company: 200, role: 4_000 } as const

export function validateTalentForm(
  values: TalentFormValues,
  messages: TalentFormMessages
): TalentFormErrors {
  const errors: TalentFormErrors = {}

  if (!values.email.trim()) {
    errors.email = messages.emailRequired
  } else if (!isValidEmail(values.email)) {
    errors.email = messages.emailInvalid
  }

  if (!values.role.trim()) {
    errors.role = messages.roleRequired
  }

  return errors
}

export function normalizeTalentForm(values: TalentFormValues): TalentFormValues {
  return {
    email: values.email.trim(),
    company: values.company.trim(),
    role: values.role.trim(),
  }
}
