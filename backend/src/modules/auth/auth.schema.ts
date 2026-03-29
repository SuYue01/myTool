import { z } from 'zod'

const displayNameSchema = z
  .string()
  .trim()
  .max(50, '昵称长度不能超过 50 个字符')
  .transform((value) => value || undefined)

export const registerSchema = z.object({
  email: z.string().trim().email('请输入正确的邮箱地址'),
  password: z.string().min(6, '密码至少 6 位').max(64, '密码长度不能超过 64 位'),
  displayName: displayNameSchema.optional(),
})

export const loginSchema = z.object({
  email: z.string().trim().email('请输入正确的邮箱地址'),
  password: z.string().min(6, '密码至少 6 位').max(64, '密码长度不能超过 64 位'),
})

export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>

