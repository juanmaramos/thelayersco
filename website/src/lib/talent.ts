// Non-copy settings for the /talent page. The copy lives in the `talent`
// namespace of messages/en.json and messages/es.json.
export const talentConfig = {
  contactEmail: "talent@thelayersco.com",
  // Replaces the mailto link and hides the visible address when set.
  contactUrlOverride: null as string | null,
  // Launch blocker: the privacy notice has no #talent section yet, so the
  // small-print link stays off until it does. Do not set this before then.
  privacyHref: null as string | null,
  showOtherRolesNote: false,
  // Noindex, no sitemap entry until Juan approves the page for search.
  indexable: false,
} as const

export const talentContactHref = (subject: string) =>
  talentConfig.contactUrlOverride ??
  `mailto:${talentConfig.contactEmail}?subject=${encodeURIComponent(subject)}`
