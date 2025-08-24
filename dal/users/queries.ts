'use client'

import { queryKeys } from '@/domain/react-query/keys'
import { useQuery } from '@tanstack/react-query'
import { call } from '@/lib/client'
import { User } from '@prisma/client'

export function useUsers() {
  return useQuery({
    queryKey: queryKeys.users,
    queryFn: () => call<User[]>('/api/users')
  })
}

export function useUser(id: string) {
  return useQuery({
    queryKey: queryKeys.user(id),
    queryFn: () => call<User>(`/api/users/${id}`),
    enabled: !!id // don't fetch until we have an id
  })
}
