import { prisma } from '../../lib/prisma.js'
import { ApiError } from '../../utils/api-error.js'
import { comparePassword, hashPassword } from '../../utils/password.js'
import { serializeUser } from '../../utils/job-record.js'
import { signAccessToken } from '../../utils/token.js'
import type { LoginInput, RegisterInput } from './auth.schema.js'

export async function registerUser(input: RegisterInput) {
  const email = input.email.toLowerCase()

  const existingUser = await prisma.user.findUnique({
    where: { email },
  })

  if (existingUser) {
    throw new ApiError(409, '该邮箱已被注册')
  }

  const passwordHash = await hashPassword(input.password)

  const user = await prisma.user.create({
    data: {
      email,
      passwordHash,
      displayName: input.displayName,
    },
  })

  return {
    user: serializeUser(user),
    accessToken: signAccessToken({
      userId: user.id,
      email: user.email,
    }),
  }
}

export async function loginUser(input: LoginInput) {
  const email = input.email.toLowerCase()

  const user = await prisma.user.findUnique({
    where: { email },
  })

  if (!user) {
    throw new ApiError(401, '邮箱或密码错误')
  }

  const isPasswordValid = await comparePassword(input.password, user.passwordHash)

  if (!isPasswordValid) {
    throw new ApiError(401, '邮箱或密码错误')
  }

  return {
    user: serializeUser(user),
    accessToken: signAccessToken({
      userId: user.id,
      email: user.email,
    }),
  }
}

export async function getCurrentUser(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  })

  if (!user) {
    throw new ApiError(404, '用户不存在')
  }

  return serializeUser(user)
}

