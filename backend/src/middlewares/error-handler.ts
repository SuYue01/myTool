import { Prisma } from '@prisma/client'
import type { ErrorRequestHandler } from 'express'
import { ApiError } from '../utils/api-error.js'

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof ApiError) {
    return res.status(error.statusCode).json({
      message: error.message,
      details: error.details ?? null,
    })
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2002') {
      return res.status(409).json({
        message: '数据冲突，唯一字段已存在',
        details: error.meta ?? null,
      })
    }
  }

  console.error(error)

  return res.status(500).json({
    message: '服务器内部错误',
  })
}

