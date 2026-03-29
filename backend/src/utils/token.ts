import jwt, { type Secret, type SignOptions } from 'jsonwebtoken'
import { env } from '../config/env.js'

export interface AuthTokenPayload {
  userId: string
  email: string
}

export function signAccessToken(payload: AuthTokenPayload) {
  return jwt.sign(payload, env.JWT_SECRET as Secret, {
    expiresIn: env.JWT_EXPIRES_IN,
  } as SignOptions)
}

export function verifyAccessToken(token: string): AuthTokenPayload {
  const decoded = jwt.verify(token, env.JWT_SECRET as Secret)

  if (typeof decoded === 'string') {
    throw new Error('Invalid token payload')
  }

  return {
    userId: String(decoded.userId),
    email: String(decoded.email),
  }
}

