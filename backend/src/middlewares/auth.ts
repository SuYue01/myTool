import type { RequestHandler } from 'express'
import { ApiError } from '../utils/api-error.js'
import { verifyAccessToken } from '../utils/token.js'

export const authenticate: RequestHandler = (req, _res, next) => {
  const authorization = req.headers.authorization

  if (!authorization?.startsWith('Bearer ')) {
    return next(new ApiError(401, '未提供有效的认证令牌'))
  }

  const token = authorization.slice('Bearer '.length).trim()

  try {
    req.auth = verifyAccessToken(token)
    next()
  } catch {
    next(new ApiError(401, '认证令牌无效或已过期'))
  }
}

