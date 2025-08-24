import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function matchesPrefix(
  pathname: string,
  prefixes: string | string[]
): boolean {
  const prefixList = Array.isArray(prefixes) ? prefixes : [prefixes]

  return prefixList.some((prefix) =>
    new RegExp(`^${prefix}(/|$)`).test(pathname)
  )
}
