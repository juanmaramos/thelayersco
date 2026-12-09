import { describe, expect, it } from "vitest"

import en from "../../messages/en.json"
import es from "../../messages/es.json"

type Tree = { [key: string]: string | Tree }

function flatten(tree: Tree, prefix = ""): Record<string, string> {
  return Object.entries(tree).reduce<Record<string, string>>(
    (result, [key, value]) => {
      const path = prefix ? `${prefix}.${key}` : key

      if (typeof value === "string") {
        result[path] = value
      } else {
        Object.assign(result, flatten(value, path))
      }

      return result
    },
    {}
  )
}

const enFlat = flatten(en)
const esFlat = flatten(es)

// ICU placeholders ({name}) and rich-text tags (<strong>) must match so a
// translation cannot silently drop or rename a value the code supplies.
const placeholders = (value: string) =>
  [...value.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort()
const tags = (value: string) =>
  [...value.matchAll(/<\/?(\w+)>/g)].map((match) => match[1]).sort()

describe("message catalogs", () => {
  it("has exactly the same keys in English and Spanish", () => {
    const enKeys = Object.keys(enFlat).sort()
    const esKeys = Object.keys(esFlat).sort()

    expect(esKeys.filter((key) => !enKeys.includes(key))).toEqual([])
    expect(enKeys.filter((key) => !esKeys.includes(key))).toEqual([])
  })

  it("has no empty strings", () => {
    for (const [key, value] of Object.entries({ ...enFlat, ...esFlat })) {
      expect(value.trim(), key).not.toBe("")
    }
  })

  it("uses the same placeholders in every translation", () => {
    for (const key of Object.keys(enFlat)) {
      expect(placeholders(esFlat[key]), key).toEqual(placeholders(enFlat[key]))
    }
  })

  it("uses the same rich-text tags in every translation", () => {
    for (const key of Object.keys(enFlat)) {
      expect(tags(esFlat[key]), key).toEqual(tags(enFlat[key]))
    }
  })

  it("does not leave long English sentences untranslated in Spanish", () => {
    const sameAsEnglish = Object.keys(enFlat).filter(
      (key) =>
        enFlat[key].length > 25 &&
        enFlat[key] === esFlat[key] &&
        // Brand and copyright lines are intentionally identical.
        !key.startsWith("languages.") &&
        key !== "footer.copyright"
    )

    expect(sameAsEnglish).toEqual([])
  })

  it("keeps skill and plugin in English in the Spanish copy", () => {
    expect(esFlat["home.pilot.skill.title"]).toBe("Skill")
    expect(esFlat["home.pilot.plugin.title"]).toBe("Plugin")
    expect(esFlat["workflowPilot.build.skill.name"]).toBe("Skill")
    expect(esFlat["workflowPilot.build.plugin.name"]).toBe("Plugin")
  })

  it("addresses the reader as tú, never usted", () => {
    const formal = /\b(usted|ustedes|su equipo|sus equipos|su empresa)\b/i

    for (const [key, value] of Object.entries(esFlat)) {
      expect(value, key).not.toMatch(formal)
    }
  })

  it("avoids Latin American forms that are not Castilian", () => {
    const latinAmerican = /\b(computadora|celular|ustedes|platicar|tomar en cuenta|ahorita|carro)\b/i

    for (const [key, value] of Object.entries(esFlat)) {
      expect(value, key).not.toMatch(latinAmerican)
    }
  })
})
