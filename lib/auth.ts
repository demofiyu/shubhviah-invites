import { hash, compare } from 'bcryptjs'
import { prisma } from './db'

const SALT_ROUNDS = 10

/**
 * Hash a password using bcryptjs
 */
export async function hashPassword(password: string): Promise<string> {
  return hash(password, SALT_ROUNDS)
}

/**
 * Verify a password against its hash
 */
export async function verifyPassword(
  password: string,
  passwordHash: string
): Promise<boolean> {
  return compare(password, passwordHash)
}

/**
 * Create a new user
 */
export async function createUser(
  email: string,
  name: string,
  password: string
) {
  const passwordHash = await hashPassword(password)
  return prisma.user.create({
    data: {
      email,
      name,
      passwordHash,
    },
  })
}

/**
 * Find user by email
 */
export async function getUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email },
  })
}

/**
 * Find user by ID
 */
export async function getUserById(id: string) {
  return prisma.user.findUnique({
    where: { id },
  })
}
