import { afterEach, describe, expect, it, vi } from "vitest"

import { POST } from "./route"

const deliveryResponse = () =>
  new Response(JSON.stringify({ id: "email_123" }), {
    headers: { "Content-Type": "application/json" },
    status: 200,
  })

function request(body: Record<string, unknown>) {
  return new Request("https://thelayersco.com/api/estimate", {
    body: JSON.stringify(body),
    headers: {
      "Content-Type": "application/json",
      origin: "https://thelayersco.com",
    },
    method: "POST",
  })
}

describe("POST /api/estimate", () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  it("sends the estimate and a private consent record", async () => {
    vi.stubEnv("RESEND_API_KEY", "test-key")
    vi.stubEnv("EMAIL_FROM", "Layers <hello@thelayersco.com>")
    vi.stubEnv("CONTACT_TO_EMAIL", "owner@example.com")
    vi.stubEnv("NEXT_PUBLIC_CANONICAL_URL", "https://thelayersco.com")
    const fetchMock = vi.fn().mockResolvedValue(deliveryResponse())
    vi.stubGlobal("fetch", fetchMock)

    const response = await POST(
      request({
        annualEmploymentCost: 100_000,
        capacityReturnPercent: 50,
        consent: true,
        currency: "USD",
        email: "operator@example.com",
        hoursPerPersonPerWeek: 10,
        marketing: true,
        name: "Ada",
        people: 6,
        website: "",
      })
    )

    expect(response.status).toBe(200)
    expect(fetchMock).toHaveBeenCalledTimes(2)
    const recipientBodies = fetchMock.mock.calls.map((call) =>
      JSON.parse(String(call[1].body))
    )
    expect(recipientBodies.map((body) => body.to)).toEqual([
      "operator@example.com",
      "owner@example.com",
    ])
    expect(recipientBodies[0].text).toContain("$75,000")
    expect(recipientBodies[0].text).toContain("Middle (50%")
    expect(recipientBodies[0].text).toContain("Discuss one workflow")
    expect(recipientBodies[0].html).toContain(
      "Want to check this against a real workflow?"
    )
    expect(recipientBodies[0].html).toContain(
      "utm_content=primary_cta#discuss"
    )
    expect(recipientBodies[0].html).toContain('role="presentation"')
    expect(recipientBodies[0].html).toContain("reply with “unsubscribe.”")
    expect(recipientBodies[1].text).toContain(
      "Marketing preference accepted: yes"
    )
  })

  it("records no marketing preference when the optional box is unticked", async () => {
    vi.stubEnv("RESEND_API_KEY", "test-key")
    vi.stubEnv("EMAIL_FROM", "Layers <hello@thelayersco.com>")
    vi.stubEnv("CONTACT_TO_EMAIL", "owner@example.com")
    vi.stubEnv("NEXT_PUBLIC_CANONICAL_URL", "https://thelayersco.com")
    const fetchMock = vi.fn().mockResolvedValue(deliveryResponse())
    vi.stubGlobal("fetch", fetchMock)

    const response = await POST(
      request({
        annualEmploymentCost: 100_000,
        capacityReturnPercent: 50,
        consent: true,
        currency: "USD",
        email: "operator@example.com",
        hoursPerPersonPerWeek: 10,
        name: "Ada",
        people: 6,
        website: "",
      })
    )

    expect(response.status).toBe(200)
    const internalBody = JSON.parse(String(fetchMock.mock.calls[1][1].body))
    expect(internalBody.text).toContain("Marketing preference accepted: no")
    const recipientBody = JSON.parse(String(fetchMock.mock.calls[0][1].body))
    expect(recipientBody.text).not.toContain("occasional workflow insights")
    expect(recipientBody.html).not.toContain("occasional workflow insights")
  })

  it("does not send without a request for the estimate", async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal("fetch", fetchMock)

    const response = await POST(
      request({
        annualEmploymentCost: 100_000,
        capacityReturnPercent: 50,
        consent: false,
        currency: "USD",
        email: "operator@example.com",
        hoursPerPersonPerWeek: 10,
        people: 6,
        website: "",
      })
    )

    expect(response.status).toBe(400)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it("rejects unsupported capacity assumptions", async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal("fetch", fetchMock)

    const response = await POST(
      request({
        annualEmploymentCost: 100_000,
        capacityReturnPercent: 45,
        consent: true,
        currency: "USD",
        email: "operator@example.com",
        hoursPerPersonPerWeek: 10,
        people: 6,
        website: "",
      })
    )

    expect(response.status).toBe(400)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it("sends the confirmation email in Spanish when Spanish is on", async () => {
    vi.stubEnv("NEXT_PUBLIC_ENABLE_ES", "true")
    vi.stubEnv("NEXT_PUBLIC_CANONICAL_URL", "https://thelayersco.com")
    vi.stubEnv("RESEND_API_KEY", "test-key")
    vi.stubEnv("EMAIL_FROM", "Layers <hello@thelayersco.com>")
    vi.stubEnv("CONTACT_TO_EMAIL", "owner@example.com")
    vi.resetModules()
    const fetchMock = vi.fn().mockResolvedValue(deliveryResponse())
    vi.stubGlobal("fetch", fetchMock)
    const { POST: localizedPost } = await import("./route")

    const response = await localizedPost(
      request({
        annualEmploymentCost: 75_000,
        capacityReturnPercent: 50,
        consent: true,
        currency: "EUR",
        email: "operador@example.com",
        hoursPerPersonPerWeek: 10,
        locale: "es",
        marketing: true,
        name: "Ada",
        people: 6,
        website: "",
      })
    )

    expect(response.status).toBe(200)
    const bodies = fetchMock.mock.calls.map(([, init]) =>
      JSON.parse(String(init.body))
    )
    const recipient = bodies.find((body) => body.to === "operador@example.com")
    expect(recipient.subject).toBe(
      "Tu estimación de oportunidad de flujo de trabajo de Layers"
    )
    expect(recipient.text).toContain("Hola Ada,")
    expect(recipient.text).toContain("Media (50% del trabajo")
    expect(recipient.text).toContain("responde con «baja»")
    expect(recipient.text).toContain("https://thelayersco.com/es?utm_source")
    expect(recipient.text).toContain("https://thelayersco.com/es/privacy")
    expect(recipient.html).toContain('<html lang="es">')
    expect(recipient.html).toContain(
      "¿Quieres comprobarlo con un flujo de trabajo real?"
    )
    expect(recipient.html).not.toContain("Want to check this")
  })

  it("keeps the English email when Spanish is off, even if es is requested", async () => {
    vi.stubEnv("NEXT_PUBLIC_ENABLE_ES", "")
    vi.stubEnv("RESEND_API_KEY", "test-key")
    vi.stubEnv("EMAIL_FROM", "Layers <hello@thelayersco.com>")
    vi.stubEnv("CONTACT_TO_EMAIL", "owner@example.com")
    vi.resetModules()
    const fetchMock = vi.fn().mockResolvedValue(deliveryResponse())
    vi.stubGlobal("fetch", fetchMock)
    const { POST: localizedPost } = await import("./route")

    await localizedPost(
      request({
        annualEmploymentCost: 75_000,
        capacityReturnPercent: 50,
        consent: true,
        currency: "USD",
        email: "operator@example.com",
        hoursPerPersonPerWeek: 10,
        locale: "es",
        people: 6,
        website: "",
      })
    )

    const recipient = fetchMock.mock.calls
      .map(([, init]) => JSON.parse(String(init.body)))
      .find((body) => body.to === "operator@example.com")
    expect(recipient.subject).toBe("Your Layers workflow opportunity estimate")
    expect(recipient.html).toContain('<html lang="en">')
  })
})
