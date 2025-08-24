// ====================
// Queries

import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '../react-query/keys'
import { Post } from '@prisma/client'
import { call } from '@/lib/client'

// ====================
export function usePosts() {
  return useQuery({
    queryKey: queryKeys.users,
    queryFn: () => call<Post[]>('posts')
  })
}
export function usePost(id: string) {
  return useQuery({
    queryKey: queryKeys.post(id),
    queryFn: () => call<Post[]>(`posts/${id}`)
  })
}
