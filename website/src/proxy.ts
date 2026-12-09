import createMiddleware from "next-intl/middleware"

import { routing } from "@/i18n/routing"

export const proxy = createMiddleware(routing)

export const config = {
  // Skip API routes, Next internals, files with an extension and the
  // extensionless metadata image routes (icons and social images).
  matcher: [
    "/((?!api|_next|_vercel|icon|apple-icon|opengraph-image|twitter-image|.*\\..*).*)",
  ],
}
