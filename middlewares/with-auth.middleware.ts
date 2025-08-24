// /middlewares/with-auth-middleware.ts
import { NextResponse } from 'next/server'
import { Role } from '@prisma/client'
import { matchesPrefix } from '@/lib/utils'
import { routesConfig } from '@/config/routes'
import { MiddlewareFactory } from '@/types/middlewares'
import { auth } from '@/lib/auth'

export const withAuthMiddleware: MiddlewareFactory = (next) => {
  return async (req, event, res) => {
    const url = req.nextUrl
    const pathname = url.pathname

    const session = await auth()
    // ------------------------
    // 1. Not logged in
    // ------------------------
    if (!session) {
      // Allow public routes only
      if (matchesPrefix(pathname, Object.values(routesConfig.public))) {
        return next(req, event, res)
      }
      // Otherwise → redirect to login
      return NextResponse.redirect(new URL(routesConfig.public['login'], url))
    }

    // ------------------------
    // 2. Logged in
    // ------------------------

    // Block access to auth pages (login/register)
    if (
      matchesPrefix(pathname, [
        routesConfig.public['login'],
        routesConfig.public['register']
      ])
    ) {
      return NextResponse.redirect(
        new URL(routesConfig.protected['dashboard'], url)
      )
    }

    // Allow other public routes (like /about, /contact)
    if (matchesPrefix(pathname, Object.values(routesConfig.public))) {
      return next(req, event, res)
    }

    // Enforce role-based restrictions
    for (const prefix of Object.keys(routesConfig.permissions) as Array<
      keyof typeof routesConfig.permissions
    >) {
      if (pathname.startsWith(prefix)) {
        const allowedRoles = routesConfig.permissions[prefix]
        const userRole = (session.user as { role: Role }).role
        if (!allowedRoles.includes(userRole)) {
          return NextResponse.redirect(new URL(routesConfig.public['404'], url))
        }
      }
    }

    // ------------------------
    // 3. Default → allow
    // ------------------------
    return next(req, event, res)
  }
}
