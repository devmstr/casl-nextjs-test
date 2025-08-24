'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { routesConfig } from '@/config/routes'

export default function SignUpPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
      headers: { 'Content-Type': 'application/json' }
    })

    if (res.ok) router.push(routesConfig.public['login'])
    else alert('Signup failed')
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 p-6 border rounded"
      >
        <h1 className="text-xl font-bold">Sign Up</h1>
        <input
          className="border p-2 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />
        <input
          className="border p-2 rounded"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        <button className="bg-green-600 text-white py-2 rounded" type="submit">
          Create Account
        </button>
      </form>
    </div>
  )
}
