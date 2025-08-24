import { findPost } from '@/domain/posts/repository'
import { notFound } from 'next/navigation'

interface Props {
  params: { id: string }
}

export default async function Page({ params }: Props) {
  const post = await findPost(params.id)
  if (!post) return notFound()

  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold mb-4">{post?.title}</h1>
      <p className="text-gray-500 mb-6">
        Created at: {post?.createdAt.toLocaleString()}
      </p>
      <div className="prose">{post?.content}</div>
    </div>
  )
}
