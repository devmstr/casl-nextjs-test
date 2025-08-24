import { getAuth } from '@/lib/auth'

export default async function DashboardPage() {
  const user = await getAuth()
  if (!user) return <div>Please log in</div>

  return (
    <div className="p-6">
      <h1 className="text-2xl">Welcome {user.email}</h1>
      <p>Your role: {user.role}</p>
    </div>
  )
}
