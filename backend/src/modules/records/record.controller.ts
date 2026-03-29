import type { Request, RequestHandler } from 'express'
import { ApiError } from '../../utils/api-error.js'
import { asyncHandler } from '../../utils/async-handler.js'
import {
  createRecord,
  deleteRecord,
  duplicateRecord,
  getRecordDetail,
  getRecordTimeline,
  listRecords,
  updateRecord,
  updateRecordStatus,
} from './record.service.js'
import type {
  RecordListQuery,
  RecordPayloadInput,
  UpdateStatusInput,
} from './record.schema.js'

function getUserId(req: Request) {
  if (!req.auth?.userId) {
    throw new ApiError(401, '未登录')
  }

  return req.auth.userId
}

function getRecordId(req: Request) {
  const id = req.params.id

  if (!id) {
    throw new ApiError(400, '记录 ID 缺失')
  }

  return id
}

export const list: RequestHandler = asyncHandler(async (req, res) => {
  const data = await listRecords(getUserId(req), req.query as unknown as RecordListQuery)
  res.json({ data })
})

export const detail: RequestHandler = asyncHandler(async (req, res) => {
  const data = await getRecordDetail(getUserId(req), getRecordId(req))
  res.json({ data })
})

export const create: RequestHandler = asyncHandler(async (req, res) => {
  const data = await createRecord(getUserId(req), req.body as RecordPayloadInput)
  res.status(201).json({
    message: '记录创建成功',
    data,
  })
})

export const update: RequestHandler = asyncHandler(async (req, res) => {
  const data = await updateRecord(getUserId(req), getRecordId(req), req.body as RecordPayloadInput)
  res.json({
    message: '记录更新成功',
    data,
  })
})

export const patchStatus: RequestHandler = asyncHandler(async (req, res) => {
  const data = await updateRecordStatus(
    getUserId(req),
    getRecordId(req),
    req.body as UpdateStatusInput,
  )
  res.json({
    message: '状态更新成功',
    data,
  })
})

export const remove: RequestHandler = asyncHandler(async (req, res) => {
  await deleteRecord(getUserId(req), getRecordId(req))
  res.status(204).send()
})

export const duplicate: RequestHandler = asyncHandler(async (req, res) => {
  const data = await duplicateRecord(getUserId(req), getRecordId(req))
  res.status(201).json({
    message: '记录复制成功',
    data,
  })
})

export const timeline: RequestHandler = asyncHandler(async (req, res) => {
  const data = await getRecordTimeline(getUserId(req), getRecordId(req))
  res.json({ data })
})
