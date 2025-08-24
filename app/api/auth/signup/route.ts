// /src/app/api/auth/signup/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { Cypher } from '@/lib/auth'

export async function POST(req: Request) {
  const { email, password, name } = await req.json()

  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) {
    return NextResponse.json({ error: 'User already exists' }, { status: 400 })
  }

  const hashed = await Cypher.hash(password)
  await prisma.user.create({
    data: {
      email,
      password: hashed,
      name,
      role: 'USER'
    }
  })

  return NextResponse.json({ success: true })
}
