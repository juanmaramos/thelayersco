import { afterEach, describe, expect, it, vi } from "vitest"

import { POST } from "./route"

const deliveryResponse = () =>
  new Response(JSON.stringify({ id: "email_123" }), {
    headers: { "Content-Type": "application/json" },
    status: 200,
  })

function request(body: Record<string, unknown>, origin = "https://thelayersco.com") {
  return new Request(`${origin}/api/talent`, {
    body: JSON.stringify(body),
    headers: {
      "Content-Type": "application/json",
      origin,
    },
    method: "POST",
  })
}

function stubEmailEnv() {
  vi.stubEnv("RESEND_API_KEY", "test-key")
  vi.stubEnv("EMAIL_FROM", "Layers <hello@thelayersco.com>")
  vi.stubEnv("CONTACT_TO_EMAIL", "owner@example.com")
}

const validBody = {
  email: "hiring@example.com",
  company: "Example Co",
  role: "An owner for our invoice-matching workflow.",
  website: "",
}

describe("POST /api/talent", () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  it("sends a validated enquiry to the internal recipient, replying to the sender", async () => {
    stubEmailEnv()
    const fetchMock = vi.fn().mockResolvedValue(deliveryResponse())
    vi.stubGlobal("fetch", fetchMock)

    const response = await POST(request(validBody))

    expect(response.status).toBe(200)
    expect(fetchMock).toHaveBeenCalledOnce()
    const sent = JSON.parse(String(fetchMock.mock.calls[0][1].body))
    expect(sent.to).toBe("owner@example.com")
    expect(sent.reply_to).toBe("hiring@example.com")
    expect(sent.subject).toBe("New Talent role enquiry — Example Co")
    expect(sent.text).toContain("An owner for our invoice-matching workflow.")
    expect(sent.text).not.toContain("Page language")
  })

  it("omits the company from the subject when none is given", async () => {
    stubEmailEnv()
    const fetchMock = vi.fn().mockResolvedValue(deliveryResponse())
    vi.stubGlobal("fetch", fetchMock)

    await POST(request({ ...validBody, company: "" }))

    const sent = JSON.parse(String(fetchMock.mock.calls[0][1].body))
    expect(sent.subject).toBe("New Talent role enquiry")
  })

  it("rejects a request from another origin", async () => {
    const response = await POST(
      new Request("https://thelayersco.com/api/talent", {
        body: "{}",
        headers: {
          "Content-Type": "application/json",
          origin: "https://example.com",
        },
        method: "POST",
      })
    )

    expect(response.status).toBe(403)
  })

  it("rejects an oversized body", async () => {
    const response = await POST(
      new Request("https://thelayersco.com/api/talent", {
        body: JSON.stringify({ ...validBody, role: "x".repeat(30_000) }),
        headers: {
          "Content-Type": "application/json",
          "Content-Length": "30000",
          origin: "https://thelayersco.com",
        },
        method: "POST",
      })
    )

    expect(response.status).toBe(413)
  })

  it("answers ok without sending anything when the honeypot is filled", async () => {
    stubEmailEnv()
    const fetchMock = vi.fn()
    vi.stubGlobal("fetch", fetchMock)

    const response = await POST(request({ ...validBody, website: "https://spam.example" }))

    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ ok: true })
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it("rejects a missing role or an invalid email", async () => {
    stubEmailEnv()
    const fetchMock = vi.fn()
    vi.stubGlobal("fetch", fetchMock)

    const noRole = await POST(request({ ...validBody, role: "  " }))
    const badEmail = await POST(request({ ...validBody, email: "not-an-email" }))

    expect(noRole.status).toBe(400)
    expect(badEmail.status).toBe(400)
    expect(await noRole.json()).toEqual({ error: "Check the required fields." })
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it("reports when email delivery is not configured", async () => {
    vi.stubEnv("RESEND_API_KEY", "")
    vi.stubEnv("EMAIL_FROM", "")
    vi.stubEnv("CONTACT_TO_EMAIL", "")

    const response = await POST(request(validBody))

    expect(response.status).toBe(503)
    expect(await response.json()).toEqual({
      error: "Email delivery is not configured.",
    })
  })

  it("reports a delivery failure", async () => {
    stubEmailEnv()
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("nope", { status: 500 }))
    )

    const response = await POST(request(validBody))

    expect(response.status).toBe(502)
    expect(await response.json()).toEqual({
      error: "Email could not be delivered.",
    })
  })

  it("answers in Spanish and labels the internal copy when the form sent es", async () => {
    vi.stubEnv("NEXT_PUBLIC_ENABLE_ES", "true")
    stubEmailEnv()
    vi.resetModules()
    const fetchMock = vi.fn().mockResolvedValue(deliveryResponse())
    vi.stubGlobal("fetch", fetchMock)
    const { POST: localizedPost } = await import("./route")

    const invalid = await localizedPost(
      request({ email: "", role: "", locale: "es", website: "" })
    )
    await localizedPost(request({ ...validBody, locale: "es" }))

    expect(invalid.status).toBe(400)
    expect(await invalid.json()).toEqual({
      error: "Revisa los campos obligatorios.",
    })
    const sent = JSON.parse(String(fetchMock.mock.calls[0][1].body))
    expect(sent.text).toContain("Page language: es")
  })
})
