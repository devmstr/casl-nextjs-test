export const queryKeys = {
  users: ['users'] as const,
  user: (id: string) => ['user', id] as const,
  posts: ['posts'] as const,
  post: (id: string) => ['post', id] as const
}
