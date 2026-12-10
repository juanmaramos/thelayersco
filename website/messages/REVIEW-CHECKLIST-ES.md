# Spanish review checklist (`es.json`)

Status: **draft, not approved.** Spanish stays off in production until the gates below are closed. This list comes from an independent read of every string pair in `en.json` and `es.json` (no page was rendered, so layout items need a real look).

## 1. Go-live gates

| # | Gate | Owner | Done |
|---|------|-------|------|
| G1 | A native Castilian speaker has reviewed `es.json` and the items in section 3. | Reviewer | ☐ |
| G2 | Juanma has approved the Spanish copy. | Juanma | ☐ |
| G3 | Whoever handles replies to estimate emails honours **"baja"** as well as "unsubscribe" (the Spanish email tells people to reply "baja"). | Juanma | ☐ |
| G4 | Decision recorded: Spanish consent text may link to the English-only Privacy Notice and Terms (see `legal.englishOnlyNotice`), or the legal pages get a Spanish version first. | Juanma / counsel | ☐ |
| G5 | Every item in sections 5 and 6 clicked through in a real browser and inbox. | Reviewer | ☐ |
| G6 | `NEXT_PUBLIC_ENABLE_ES=true` set for Production in Vercel, redeployed, footer shows the English / Español picker, `/es` loads. | Juanma | ☐ |

## 2. Rules the Spanish must keep (same as English)

No guarantees or promised savings. No prices. No founder or employer credentials. No Amplio. No partnership or endorsement claim for vendor names. The pilot is validation only; production is separate. The "typically 4–6 weeks" hedge stays. Consent and privacy wording must be no stronger and no weaker than English. Plain marketing voice, not contract-like, not slogan-like. Conventions: tú for the reader, vosotros for questions addressed to Layers, "skill" and "plugin" stay in English.

## 3. String fixes to review

Severity: **S** = should fix, **P** = polish, **D** = decision.

### Meaning that could create or remove a claim

| Key | English | Draft | Suggested | Sev |
|---|---|---|---|---|
| `home.pilot.body`, `workflowPilot.hero.body`, `workflowPilot.launch.redesign.description`, `workflowPilot.faq.replaceTools.answer` | tests a working version on your real cases | "una versión que funciona" (reads as an outcome claim) | "una versión funcional" | S (top) |
| `home.estimate.title` | Estimate what one workflow could free up. | "Calcula cuánto podría liberar…" | "Estima cuánto podría liberar un flujo de trabajo." | S |
| `calculator.resultLabel` | Working estimate | "Estimación de trabajo" | "Estimación orientativa" | S |
| `calculator.scenarioHint` | examples, not benchmarks or forecasts | "no referencias ni previsiones" | "Son ejemplos, no valores de referencia ni previsiones." | S |
| `emails.estimate.disclaimer` | not a forecast or a cash saving | "ni un ahorro en efectivo" | "no es una previsión ni un ahorro real de costes" | S |
| `home.approach.production.decision` | use it safely | "con seguridad" (also means "surely") | "de forma segura" | S |
| `home.faq.aiWorkflow.answer`, `home.practices.people.description` | consequential / every material decision | "decisiones importantes" | "decisiones con consecuencias" / "todas las decisiones relevantes" | P |
| `home.faq.firstWorkflow.answer`, `workflowPilot.workstreams.lead` | frequent and painful | "frecuente y costoso" (adds a cost claim) | "frecuente y laborioso" | P |
| `talent.howHeading` | How it works | "Cómo trabajamos" | "Cómo funciona" | S |
| `talent.cta` | Tell us about a role | "qué puesto buscas" (reads as a job-seeker) | "qué puesto necesitas cubrir" | S |

### Consent, privacy, opt-in, email

| Key | Issue | Suggested | Sev |
|---|---|---|---|
| `emails.estimate.unsubscribeText` / `unsubscribeHtml` | Tells people to reply "baja" | Confirm G3 | D |
| `forms.consent`, `calculator.privacy`, `talent.smallPrint` | Same legal strength, but links to an English-only notice | Decide G4 | D |
| `common.privacyNotice`, `forms.consent`, `calculator.privacy` | "Aviso de privacidad" is the Mexican statutory term | "Política de privacidad", or keep on purpose | D |
| `calculator.emailConsent`, `calculator.privacy`, unsubscribe lines | "occasional workflow insights" worded three ways | One phrase everywhere, e.g. "contenidos ocasionales sobre flujos de trabajo" | S |
| `emails.estimate.operatedBy` | "Layers está operada por…" (calque on a legal-identity line) | "Layers es un servicio gestionado por {legalName}." Confirm with counsel | S |
| `emails.estimate.subject` / `title` | Noun stack reads as "Layers' workflow" | "Tu estimación de Layers para un flujo de trabajo" | S |
| `emails.estimate.nextStepText` | Stilted | "Si crees que merece la pena comprobar la cifra, podemos revisar un flujo de trabajo contigo…" | P |
| `emails.estimate.greetingNamed` | "Hola {name}," | "Hola, {name}:" | P |
| `talent.form.email` vs `forms.email`, `calculator.emailLabel` | "profesional" vs "de trabajo" | Pick one | P |

### Mistranslation, register, Castilian vs Latin American

| Key | Draft | Suggested | Sev |
|---|---|---|---|
| `home.practices.services.examples` | "Reunión de evidencias" (reads as a meeting) | "Recopilación de evidencias" | S |
| `calculator.costHint` | "cargas sociales… beneficios" (profits) | "cotizaciones sociales a cargo de la empresa y beneficios sociales" | S |
| `home.deliverable.title` | "que tu equipo puede asumir" | "de los que tu equipo puede hacerse cargo" | S |
| `home.practices.title`, `home.hero.lead`, `home.practices.services.name`, `workflowPilot.process.body` | "entrega a clientes" (calque of "delivery") | "prestación de servicios a clientes" | S |
| `home.approach.holdsUp.title` | "Ver cómo aguanta" (too colloquial) | "Ver cómo responde en el uso real" | P |
| `home.outcomes.judgment.name` | "Más tiempo para el criterio" | "Más tiempo para decidir con criterio" | P |
| `talent.body` | "manejarlo" (Latin American) | "llevarlo" | P |
| `calculator.peopleHint`, `calculator.hoursHint` | "colaboradores", "promedio" | "quienes participan habitualmente", "una media" | P |
| `home.approach.measure.decision` | "¿Mejoró…?" | "¿Ha mejorado el resultado sin bajar la calidad?" | P |
| `footer.location` | "Trabajando desde…" | "Trabajamos desde Miami, Madrid y Dubái." | P |
| both `itSecurity.answer` keys | Repetition; "registro" is ambiguous | "responde del flujo", "perímetro de datos", "registros de actividad" | P |
| `workflowPilot.faq.ownership.question` | "producimos" (client becomes the producer) | "¿De quién es el trabajo resultante?" | P |
| `talent.roles.business.items.peopleOps` | "operaciones de personas" | "operaciones de RR. HH. (People Ops)" | P |
| `calculator.emailSent`, `forms.submitFailed`, `api.check*` | "Revisa" (Latin American for "check") | "Comprueba" | P |
| `calculator.method` | "semana laboral" and "semanas laborables" mixed | One form | P |

### Terminology (fix everywhere, not string by string)

| English | Draft | Recommended |
|---|---|---|
| workflow | "flujo de trabajo", but "procesos" in `talent.headline`, `talent.body`, `talent.roles.business.items.workflow` | "flujo de trabajo"; "flujo" on second mention |
| workforce | "de personal", "People y Workforce", "plantilla" | one term, e.g. "plantilla" or "gestión de plantilla" |
| evidence vs tests | "pruebas" used for both | "evidencias" for evidence; "pruebas" only for tests |
| measures | "medidas" (reads as actions taken) | "indicadores" |
| go or no-go | left in English in 7 strings | decide: keep as jargon, or "seguir o no seguir" |
| baseline | "situación de partida (actual)" | "punto de partida" or "línea base" |
| capacity value | "valor… de la capacidad" | "valor de la capacidad liberada" |
| working version | "versión que funciona" | "versión funcional" |
| English leftovers | `talent.eyebrow` "Talent", `footer.talentLink` "AI-native talent", "RFP" | "Talento", "Talento nativo en IA" |

### Numbers, SEO and layout

| Item | Check | Sev |
|---|---|---|
| Number and currency format (`es-ES`) | 4-digit numbers have no thousands separator ("4680 US$"), GBP shows as "GBP". Check calculator and email. | S |
| Header: `header.nav.pilot` (26 chars vs 14), `header.cta` (31 vs 20) | Buttons do not wrap. Suggest "Piloto" and "Hablemos". Check 1024–1280px and the mobile menu. | S |
| Long buttons: `home.practices.people.cta` (53), `home.pilot.cta` (43), `calculator.reveal` (35) | Check at 320–375px. | S |
| `home.hero.title` / `social.title` (67 vs 46 chars) | Suggest "Convierte flujos de trabajo manuales en sistemas de producción." Check `/social-image/es`. | S |
| Eyebrows `home.estimate.label` (49), `workflowPilot.process.label` (41) | Suggest "Estimación de oportunidad", "El proceso antes que la plataforma". | S |
| `metadata.pilot.description` (~213 chars), `metadata.home.title` (~80) | Will truncate in search results. | P |

### Also decide at source (applies to English and Spanish)

- `home.teamProof`: a team-credential claim about connectors built for insurance, human-capital and consulting organisations. It conflicts with the "no founder or prior-employer credentials" decision if it is ever displayed. Confirm it stays hidden.
- `workflowPilot.deliverables.productionScope` lists "price" as a pilot output. Confirm that means the production quote, not a published price.

## 4. Glossary to agree before editing

Agree the Spanish term for: flujo de trabajo, piloto, punto de partida, seguir o no seguir, liberar horas, valor de la capacidad, estimación/estimar, cálculo, indicadores, evidencias, responsable, traspaso, plantilla, prestación de servicios, versión funcional. Record the agreed list here.

## 5. Pages and flows to click through (with `NEXT_PUBLIC_ENABLE_ES=true`)

Pages: `/es`, `/es/workflow-pilot`, `/es/talent`, `/es/privacy` and `/es/terms` (English body plus the Spanish notice), an unknown `/es/...` path (not-found), `/es/workflow-launch`, `/social-image/es`.

Flows:
- [ ] Calculator: switch currency (USD, EUR, GBP) and scenario; reveal the email form; send with and without the marketing box.
- [ ] Contact form: each validation error, then success.
- [ ] Talent form: missing-role error, then success.
- [ ] Footer shows the English / Español picker and each link keeps the language.
- [ ] Header and mobile menu at 320, 768, 1024 and 1280px.
- [ ] FAQ accordions open and read correctly.

## 6. Check in a real inbox and a real browser

- [ ] Estimate email, HTML and plain text: subject, preheader, big figure, scenario label, privacy link target, number formats. The unsubscribe line appears only when the box was ticked.
- [ ] API error messages (`api.*`): force a 400 and a 503 from the contact, estimate and talent forms and see where the page shows them.
- [ ] Errors raised before the body is read (bad origin, oversized or invalid body) also come back in Spanish.
- [ ] Internal notification emails to Layers stay in English with "Page language: es". That is expected.

## 7. Sign-off

Reviewer: ____________  Date: ________  Juanma approval: ____________  Date: ________
