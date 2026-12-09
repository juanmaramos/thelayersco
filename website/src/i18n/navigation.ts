import { createNavigation } from "next-intl/navigation"

import { routing } from "./routing"

// Locale-aware usePathname (returns the path without the locale prefix),
// redirect and Link. Plain <a> elements use localizeHref from ./href.
export const { Link, redirect, permanentRedirect, usePathname } =
  createNavigation(routing)
