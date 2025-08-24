'use client'
import { Button } from '@/components/ui/button'
import { Icons } from '@/icons'
import { useRouter } from 'next/navigation'

export default function Component() {
  const router = useRouter()

  return (
    <div className="flex items-center min-h-screen px-4 py-12 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      <div className="w-full space-y-6 text-center">
        <div className="space-y-3">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl animate-bounce">
            404
          </h1>
          <p className="text-gray-500">
            {"Looks like you've ventured into the unknown digital realm."}
          </p>
        </div>
        <Button variant="outline" onClick={() => router.back()}>
          <Icons.leftArrow className="w-4 h-4 mr-2" />
          Return to website
        </Button>
      </div>
    </div>
  )
}
