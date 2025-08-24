// lib/withAuth.ts
import { NextRequest, NextResponse } from 'next/server'
import { getAuth } from './session'
import { Role } from '@prisma/client'

export function withAuth<T>(
  handler: (
    req: NextRequest,
    user: Awaited<ReturnType<typeof getAuth>>,
    context?: any
  ) => Promise<T | NextResponse>,
  role?: Role | Role[]
) {
  return async (req: NextRequest, context: any) => {
    const user = await getAuth()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    if (role) {
      const roles = Array.isArray(role) ? role : [role]
      if (!roles.includes(user.role)) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
      }
    }

    // Authorized — call your route handler
    return handler(req, user, context)
  }
}
