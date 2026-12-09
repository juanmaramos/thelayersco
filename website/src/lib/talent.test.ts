import { readFileSync } from "node:fs"
import { join } from "node:path"

import { describe, expect, it } from "vitest"

import en from "../../messages/en.json"
import es from "../../messages/es.json"
import sitemap from "@/app/sitemap"
import { talentConfig } from "@/lib/talent"
import { validateTalentForm } from "@/lib/talent-form"

const source = (path: string) =>
  readFileSync(join(process.cwd(), path), "utf8")

const catalogs = { en, es } as const

const bannedTerms = [
  "%",
  "fee",
  "retainer",
  "guarantee",
  "discount",
  "a éxito",
  "honorarios",
  "tarifa",
  "garantía",
  "descuento",
  "candidates ready",
  "AI-powered",
  "network",
]

const talentStrings = (talent: (typeof catalogs)["en"]["talent"]) => [
  talent.eyebrow,
  talent.headline,
  talent.body,
  talent.rolesHeading,
  talent.roles.technical.label,
  ...Object.values(talent.roles.technical.items),
  talent.roles.business.label,
  ...Object.values(talent.roles.business.items),
  talent.otherRolesNote,
  talent.howHeading,
  ...Object.values(talent.steps),
  talent.cta,
  ...Object.values(talent.form),
  talent.smallPrint,
]

describe("talent page catalog", () => {
  it("has the same keys in English and Spanish, with four technical roles, six business roles and three steps", () => {
    expect(Object.keys(es.talent).sort()).toEqual(Object.keys(en.talent).sort())
    for (const catalog of [en, es]) {
      expect(Object.keys(catalog.talent.roles.technical.items)).toHaveLength(4)
      expect(Object.keys(catalog.talent.roles.business.items)).toHaveLength(6)
    }
    expect(Object.keys(en.talent.steps)).toHaveLength(3)
    expect(Object.keys(es.talent.steps)).toHaveLength(3)
  })

  it.each(["en", "es"] as const)(
    "makes no commercial, speed or network claims in %s",
    (locale) => {
      const text = talentStrings(catalogs[locale].talent).join("\n").toLowerCase()

      for (const term of bannedTerms) {
        expect(text, `"${term}" in ${locale}`).not.toContain(term.toLowerCase())
      }
    }
  )

  it("labels the footer link the same way in both languages", () => {
    expect(en.footer.talentLink).toBe("AI-native talent")
    expect(es.footer.talentLink).toBe("AI-native talent")
  })
})

describe("talent config", () => {
  it("puts no email address or mailto link in the catalogs or the page", () => {
    for (const catalog of [en, es]) {
      const text = talentStrings(catalog.talent).join("\n")
      expect(text).not.toMatch(/[@＠]/)
    }

    for (const path of [
      "src/components/talent/talent-page.tsx",
      "src/components/talent/talent-route.tsx",
      "src/components/talent/talent-form.tsx",
      "src/lib/talent.ts",
    ]) {
      expect(source(path)).not.toMatch(/mailto:|[@＠]thelayersco/)
    }
  })

  it("keeps the site email out of the talent page footer", () => {
    expect(source("src/components/talent/talent-route.tsx")).toContain(
      "contactEmail={null}"
    )
  })

  it("jumps the header button to the enquiry form", () => {
    expect(source("src/components/talent/talent-route.tsx")).toContain(
      'ctaHref="#enquiry"'
    )
    expect(source("src/components/talent/talent-page.tsx")).toContain('id="enquiry"')
  })

  it("only shows a privacy link once the privacy page has a #talent section", () => {
    if (talentConfig.privacyHref !== null) {
      expect(source("src/app/[locale]/privacy/page.tsx")).toContain('id="talent"')
    } else {
      expect(talentConfig.privacyHref).toBeNull()
    }
  })

  it("keeps the page out of the header, homepage and sitemap until indexable", () => {
    expect(source("src/components/site/site-header.tsx")).not.toContain("/talent")
    expect(source("src/components/version-two/version-two-page.tsx")).not.toContain(
      "/talent"
    )
    expect(source("src/components/version-two/version-two-route.tsx")).not.toContain(
      "/talent"
    )

    if (!talentConfig.indexable) {
      expect(sitemap().some((entry) => entry.url.includes("/talent"))).toBe(false)
      expect(source("src/app/[locale]/talent/page.tsx")).toContain("index: false")
    }
  })
})

describe("talent form validation", () => {
  const messages = {
    emailRequired: "email required",
    emailInvalid: "email invalid",
    roleRequired: "role required",
  }

  it("requires a valid work email and a role, and treats the company as optional", () => {
    expect(
      validateTalentForm({ email: "", company: "", role: "" }, messages)
    ).toEqual({ email: "email required", role: "role required" })
    expect(
      validateTalentForm({ email: "nope", company: "", role: "A role" }, messages)
    ).toEqual({ email: "email invalid" })
    expect(
      validateTalentForm(
        { email: "a@example.com", company: "", role: "A role" },
        messages
      )
    ).toEqual({})
  })
})
