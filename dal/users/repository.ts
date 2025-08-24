import { generateId } from '@/lib/id-generator'
import { prisma } from '@/lib/prisma'
import { User } from '@prisma/client'

export async function listUsers() {
  return prisma.user.findMany()
}

export async function findUser(id: string) {
  return prisma.user.findUnique({ where: { id } })
}

export async function createUser(data: User) {
  return prisma.user.create({
    data: {
      ...data,
      id: generateId()
    }
  })
}

export async function updateUser(id: string, data: Omit<User, 'id'>) {
  return prisma.user.update({
    where: { id },
    data
  })
}

export async function deleteUser(id: string) {
  return prisma.user.delete({ where: { id } })
}
