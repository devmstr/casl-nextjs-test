import { useQueryClient, useMutation } from '@tanstack/react-query'
import { call } from '@/lib/client'
import { queryKeys } from '../react-query/keys'

export function useCreateUser() {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (data: { email: string }) =>
      call('/api/users', {
        method: 'POST',
        data
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.users })
    }
  })
}

export function useDeleteUser() {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => call(`/api/users/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.users })
    }
  })
}
