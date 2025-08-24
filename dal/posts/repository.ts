import { generateId } from '@/lib/id-generator'
import { prisma } from '@/lib/prisma'
import { Post } from '@prisma/client'

export async function listPosts() {
  return prisma.post.findMany()
}

export async function findPost(id: string) {
  return prisma.post.findUnique({ where: { id } })
}

export async function createPost(data: Post) {
  return prisma.post.create({
    data: {
      ...data,
      id: generateId()
    }
  })
}

export async function updatePost(id: string, data: Omit<Post, 'id'>) {
  return prisma.post.update({
    where: { id },
    data
  })
}

export async function deletePost(id: string) {
  return prisma.post.delete({ where: { id } })
}
