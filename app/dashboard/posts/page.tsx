import { listPosts } from '@/domain/posts/repository'
import Link from 'next/link'

export default async function Page() {
  const posts = await listPosts()

  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold mb-6">Posts</h1>
      <ul className="space-y-4">
        {posts?.map((post) => (
          <li
            key={post.id}
            className="border p-4 rounded-md hover:shadow-md transition"
          >
            <Link
              href={`/dashboard/posts/${post.id}`}
              className="text-xl font-semibold text-blue-600 hover:underline"
            >
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
