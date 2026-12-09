import { defaultLocale } from "@/i18n/config"
import {
  getApiTranslator,
  resolveRequestLocale,
} from "@/lib/server/locale"
import {
  escapeHtml,
  getEmailDeliveryConfig,
  isSameOriginRequest,
  requestBodyIsTooLarge,
  sendEmail,
} from "@/lib/server/email"
import {
  normalizeTalentForm,
  talentFormLimits,
  validateTalentForm,
} from "@/lib/talent-form"

export const runtime = "nodejs"

function readString(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.slice(0, maxLength) : ""
}

export async function POST(request: Request) {
  // Until the body is read, the page language comes from the Referer.
  let t = getApiTranslator(resolveRequestLocale(request))

  if (!isSameOriginRequest(request)) {
    return Response.json({ error: t("originRejected") }, { status: 403 })
  }

  if (requestBodyIsTooLarge(request)) {
    return Response.json({ error: t("tooLarge") }, { status: 413 })
  }

  let body: Record<string, unknown>

  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return Response.json({ error: t("invalidBody") }, { status: 400 })
  }

  const locale = resolveRequestLocale(request, body.locale)
  t = getApiTranslator(locale)

  // The honeypot field: bots fill it, people never see it. Answer as if the
  // enquiry was accepted so a bot learns nothing.
  if (readString(body.website, 200)) {
    return Response.json({ ok: true })
  }

  const values = {
    email: readString(body.email, talentFormLimits.email),
    company: readString(body.company, talentFormLimits.company),
    role: readString(body.role, talentFormLimits.role),
  }
  const errors = validateTalentForm(values, {
    emailRequired: "",
    emailInvalid: "",
    roleRequired: "",
  })

  if (Object.keys(errors).length > 0) {
    return Response.json({ error: t("checkRequiredFields") }, { status: 400 })
  }

  const config = getEmailDeliveryConfig()

  if (!config) {
    return Response.json({ error: t("emailNotConfigured") }, { status: 503 })
  }

  const normalized = normalizeTalentForm(values)
  const companyLabel = normalized.company || "Not provided"
  const subjectCompany = normalized.company
    ? ` — ${normalized.company.replace(/[\r\n]+/g, " ").slice(0, 80)}`
    : ""
  const text = [
    "New Talent role enquiry",
    "",
    `Email: ${normalized.email}`,
    `Company: ${companyLabel}`,
    ...(locale === defaultLocale ? [] : [`Page language: ${locale}`]),
    "",
    "Role to fill:",
    normalized.role,
  ].join("\n")
  const html = `
    <h1>New Talent role enquiry</h1>
    <p><strong>Email:</strong> ${escapeHtml(normalized.email)}</p>
    <p><strong>Company:</strong> ${escapeHtml(companyLabel)}</p>
    ${locale === defaultLocale ? "" : `<p><strong>Page language:</strong> ${escapeHtml(locale)}</p>`}
    <h2>Role to fill</h2>
    <p>${escapeHtml(normalized.role).replaceAll("\n", "<br />")}</p>
  `

  try {
    await sendEmail(config, {
      html,
      replyTo: normalized.email,
      subject: `New Talent role enquiry${subjectCompany}`,
      text,
      to: config.internalRecipient,
    })
  } catch {
    return Response.json({ error: t("emailNotDelivered") }, { status: 502 })
  }

  return Response.json({ ok: true })
}
