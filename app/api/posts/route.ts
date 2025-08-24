import { createPost, listPosts } from '@/domain/posts/repository'
import { withAuth } from '@/lib/auth'
import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  const posts = await listPosts()

  if (!posts) {
    return NextResponse.json({ error: 'Post not found' }, { status: 404 })
  }

  return NextResponse.json(posts)
}

export const POST = withAuth(
  async (req: NextRequest, user) => {
    const body = await req.json()
    const post = await createPost({
      ...body,
      ownerId: user?.id
    })
    return NextResponse.json(post, { status: 201 })
  },
  ['USER']
)
