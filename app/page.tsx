import { buttonVariants } from '@/components/ui/button'
import { routesConfig } from '@/config/routes'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />
      </main>
      <div className="flex gap-4 row-start-3">
        <Link
          className={cn(buttonVariants({ variant: 'outline' }))}
          href={routesConfig.public['login']}
        >
          Signin
        </Link>
        <Link className={cn(buttonVariants())} href="/auth/signup">
          Signup
        </Link>
      </div>
    </div>
  )
}
