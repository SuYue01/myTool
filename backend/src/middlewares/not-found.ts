import type { RequestHandler } from 'express'
import { ApiError } from '../utils/api-error.js'

export const notFoundHandler: RequestHandler = (req, _res, next) => {
  next(new ApiError(404, `接口不存在: ${req.method} ${req.originalUrl}`))
}

