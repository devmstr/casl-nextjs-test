'use server'

import { auth } from '.'

export async function getAuth() {
  const session = await auth()
  return session?.user ?? null
}
