import type { Request, RequestHandler } from 'express'
import { z } from 'zod'
import { ApiError } from '../../utils/api-error.js'
import { asyncHandler } from '../../utils/async-handler.js'
import {
  getCalendar,
  getDashboardSummary,
  getReminders,
  markAllRemindersRead,
  markReminderRead,
} from './dashboard.service.js'

function getUserId(req: Request) {
  if (!req.auth?.userId) {
    throw new ApiError(401, '未登录')
  }

  return req.auth.userId
}

function getReminderId(req: Request) {
  const reminderId = req.params.reminderId

  if (!reminderId) {
    throw new ApiError(400, '提醒 ID 缺失')
  }

  return reminderId
}

export const reminderIdParamSchema = z.object({
  reminderId: z.string().trim().min(1, '提醒 ID 不能为空'),
})

export const summary: RequestHandler = asyncHandler(async (req, res) => {
  const data = await getDashboardSummary(getUserId(req))
  res.json({ data })
})

export const calendar: RequestHandler = asyncHandler(async (req, res) => {
  const data = await getCalendar(getUserId(req))
  res.json({ data })
})

export const reminders: RequestHandler = asyncHandler(async (req, res) => {
  const data = await getReminders(getUserId(req))
  res.json({ data })
})

export const readReminder: RequestHandler = asyncHandler(async (req, res) => {
  const data = await markReminderRead(getUserId(req), getReminderId(req))
  res.json({
    message: '提醒已标记为已读',
    data,
  })
})

export const readAllReminders: RequestHandler = asyncHandler(async (req, res) => {
  const data = await markAllRemindersRead(getUserId(req))
  res.json({
    message: '所有提醒已处理',
    data,
  })
})
