import type { Locale } from "@/i18n/config"
import { escapeHtml } from "@/lib/server/email"
import {
  getCalculatorTranslator,
  getEstimateEmailTranslator,
} from "@/lib/server/locale"
import type { CapacityReturnPercent } from "@/lib/workflow-opportunity"

type EstimateEmailInput = {
  address: string
  annualEmploymentCost: string
  capacityScenario: { key: "cautious" | "planning" | "stretch"; percent: CapacityReturnPercent }
  currentWorkflowValue: string
  estimatedAnnualCapacityValue: string
  greeting: string
  hoursPerPersonPerWeek: number
  hoursReturned: string
  legalName: string
  locale: Locale
  marketing: boolean
  people: number
  privacyUrl: string | null
  rerunUrl: string | null
  talkUrl: string | null
  workingWeeksPerYear: number
  workingWeeksReturned: string
}

export function buildEstimateEmail({
  address,
  annualEmploymentCost,
  capacityScenario,
  currentWorkflowValue,
  estimatedAnnualCapacityValue,
  greeting,
  hoursPerPersonPerWeek,
  hoursReturned,
  legalName,
  locale,
  marketing,
  people,
  privacyUrl,
  rerunUrl,
  talkUrl,
  workingWeeksPerYear,
  workingWeeksReturned,
}: EstimateEmailInput) {
  const t = getEstimateEmailTranslator(locale)
  const capacityAssumption = t("scenarioValue", {
    label: getCalculatorTranslator(locale)(
      `scenarios.${capacityScenario.key}.label` as const
    ),
    percent: capacityScenario.percent,
  })
  const inputsBody = t("inputsBody", {
    people,
    hours: hoursPerPersonPerWeek,
    cost: annualEmploymentCost,
  })
  const inputsBodyHtml = t("inputsBodyHtml", {
    people,
    hours: hoursPerPersonPerWeek,
    cost: annualEmploymentCost,
  })
  const weeks = String(workingWeeksPerYear)
  const resultText = [
    greeting,
    "",
    t("title"),
    "",
    `${t("annualValue")}: ${estimatedAnnualCapacityValue}`,
    `${t("hoursReturned")}: ${hoursReturned}`,
    `${t("weeksReturned")}: ${workingWeeksReturned}`,
    `${t("currentValue")}: ${currentWorkflowValue}`,
    "",
    `${t("inputsLabel")} ${inputsBody}`,
    `${t("scenarioLabel")} ${capacityAssumption}.`,
    t("methodText", { weeks }),
    "",
    t("nextStepText"),
    ...(talkUrl ? ["", `${t("discussLabel")}: ${talkUrl}`] : []),
    ...(rerunUrl ? [`${t("rerunLabel")}: ${rerunUrl}`] : []),
    "",
    t("disclaimer"),
    "",
    t("operatedBy", { legalName }),
    address,
    ...(privacyUrl ? [`${t("privacy")}: ${privacyUrl}`] : []),
    ...(marketing ? [t("unsubscribeText")] : []),
  ].join("\n")

  const resultHtml = `<!doctype html>
<html lang="${locale}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light">
    <meta name="supported-color-schemes" content="light">
    <title>${escapeHtml(t("title"))}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f3f6f8;color:#11161c;font-family:Arial,Helvetica,sans-serif;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${escapeHtml(t("preheader"))}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;background-color:#f3f6f8;">
      <tr>
        <td align="center" style="padding:24px 12px;">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;border-collapse:collapse;background-color:#ffffff;border:1px solid #c8d2dc;">
            <tr>
              <td style="padding:24px 32px;background-color:#11161c;color:#f4f7fa;font-size:24px;line-height:30px;font-weight:700;letter-spacing:-0.5px;">Layers</td>
            </tr>
            <tr>
              <td style="padding:36px 32px 38px;background-color:#1754d1;color:#f4f7fa;">
                <p style="margin:0 0 16px;font-family:'Courier New',Courier,monospace;font-size:11px;line-height:18px;letter-spacing:1.3px;text-transform:uppercase;">${escapeHtml(t("eyebrow"))}</p>
                <p style="margin:0 0 8px;font-size:15px;line-height:24px;">${escapeHtml(t("annualValue"))}</p>
                <p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:52px;line-height:56px;letter-spacing:-2px;">${escapeHtml(estimatedAnnualCapacityValue)}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:32px;">
                <p style="margin:0 0 24px;font-size:16px;line-height:26px;">${escapeHtml(greeting)}</p>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;border-top:1px solid #c8d2dc;">
                  <tr>
                    <td style="padding:14px 0;border-bottom:1px solid #c8d2dc;color:#5d6874;font-size:14px;line-height:20px;">${escapeHtml(t("hoursReturned"))}</td>
                    <td align="right" style="padding:14px 0;border-bottom:1px solid #c8d2dc;font-size:17px;line-height:22px;font-weight:700;">${escapeHtml(hoursReturned)}</td>
                  </tr>
                  <tr>
                    <td style="padding:14px 0;border-bottom:1px solid #c8d2dc;color:#5d6874;font-size:14px;line-height:20px;">${escapeHtml(t("weeksReturned"))}</td>
                    <td align="right" style="padding:14px 0;border-bottom:1px solid #c8d2dc;font-size:17px;line-height:22px;font-weight:700;">${escapeHtml(workingWeeksReturned)}</td>
                  </tr>
                  <tr>
                    <td style="padding:14px 0;border-bottom:1px solid #c8d2dc;color:#5d6874;font-size:14px;line-height:20px;">${escapeHtml(t("currentValue"))}</td>
                    <td align="right" style="padding:14px 0;border-bottom:1px solid #c8d2dc;font-size:17px;line-height:22px;font-weight:700;">${escapeHtml(currentWorkflowValue)}</td>
                  </tr>
                </table>

                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin-top:24px;border-collapse:collapse;background-color:#eaf0f4;">
                  <tr>
                    <td style="padding:20px;">
                      <p style="margin:0 0 8px;font-family:'Courier New',Courier,monospace;font-size:11px;line-height:18px;letter-spacing:1px;text-transform:uppercase;color:#1754d1;">${escapeHtml(t("howCalculated"))}</p>
                      <p style="margin:0 0 8px;font-size:14px;line-height:22px;"><strong>${escapeHtml(t("inputsLabel"))}</strong> ${escapeHtml(inputsBodyHtml)}</p>
                      <p style="margin:0;font-size:14px;line-height:22px;"><strong>${escapeHtml(t("scenarioLabelHtml"))}</strong> ${escapeHtml(capacityAssumption)}. ${escapeHtml(t("methodHtml", { weeks }))}</p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:32px;background-color:#e5ecff;border-top:1px solid #c8d2dc;">
                <p style="margin:0 0 10px;font-family:Georgia,'Times New Roman',serif;font-size:28px;line-height:34px;letter-spacing:-0.6px;">${escapeHtml(t("ctaTitle"))}</p>
                <p style="margin:0 0 24px;color:#293039;font-size:15px;line-height:24px;">${escapeHtml(t("ctaBody"))}</p>
                ${talkUrl ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td bgcolor="#11161c" style="background-color:#11161c;"><a href="${escapeHtml(talkUrl)}" style="display:inline-block;padding:14px 20px;color:#f4f7fa;font-size:15px;line-height:20px;font-weight:700;text-decoration:none;">${escapeHtml(t("discussLabel"))}&nbsp;&nbsp;→</a></td></tr></table>` : ""}
                ${rerunUrl ? `<p style="margin:20px 0 0;font-size:13px;line-height:20px;"><a href="${escapeHtml(rerunUrl)}" style="color:#11161c;text-decoration:underline;">${escapeHtml(t("rerunLabel"))}</a></p>` : ""}
              </td>
            </tr>
            <tr>
              <td style="padding:24px 32px;background-color:#11161c;color:#aeb8c3;font-size:11px;line-height:18px;">
                <p style="margin:0 0 12px;">${escapeHtml(t("disclaimer"))}</p>
                <p style="margin:0;">${escapeHtml(t("operatedBy", { legalName }))} ${escapeHtml(address)}${privacyUrl ? ` · <a href="${escapeHtml(privacyUrl)}" style="color:#f4f7fa;text-decoration:underline;">${escapeHtml(t("privacy"))}</a>` : ""}</p>
                ${marketing ? `<p style="margin:12px 0 0;">${escapeHtml(t("unsubscribeHtml"))}</p>` : ""}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`

  return { html: resultHtml, text: resultText }
}
