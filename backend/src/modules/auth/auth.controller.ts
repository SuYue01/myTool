import type { RequestHandler } from 'express'
import { asyncHandler } from '../../utils/async-handler.js'
import { ApiError } from '../../utils/api-error.js'
import { getCurrentUser, loginUser, registerUser } from './auth.service.js'

export const register: RequestHandler = asyncHandler(async (req, res) => {
  const result = await registerUser(req.body)

  res.status(201).json({
    message: '注册成功',
    data: result,
  })
})

export const login: RequestHandler = asyncHandler(async (req, res) => {
  const result = await loginUser(req.body)

  res.json({
    message: '登录成功',
    data: result,
  })
})

export const me: RequestHandler = asyncHandler(async (req, res) => {
  if (!req.auth?.userId) {
    throw new ApiError(401, '未登录')
  }

  const user = await getCurrentUser(req.auth.userId)

  res.json({
    data: user,
  })
})

