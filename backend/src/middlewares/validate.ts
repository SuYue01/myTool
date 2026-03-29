import type { RequestHandler } from 'express'
import { z, type ZodTypeAny } from 'zod'
import { ApiError } from '../utils/api-error.js'

interface SchemaGroup {
  body?: ZodTypeAny
  query?: ZodTypeAny
  params?: ZodTypeAny
}

export function validate(schemaGroup: SchemaGroup): RequestHandler {
  return (req, _res, next) => {
    const parser = z.object({
      body: schemaGroup.body ?? z.any(),
      query: schemaGroup.query ?? z.any(),
      params: schemaGroup.params ?? z.any(),
    })

    const result = parser.safeParse({
      body: req.body,
      query: req.query,
      params: req.params,
    })

    if (!result.success) {
      return next(new ApiError(400, '请求参数校验失败', result.error.flatten()))
    }

    req.body = result.data.body
    req.query = result.data.query
    req.params = result.data.params
    next()
  }
}

