import { prisma } from '../../lib/prisma.js'
import { ApiError } from '../../utils/api-error.js'
import {
  buildCalendarEvents,
  buildReminders,
  computeStatistics,
  getUpcomingSchedules,
  serializeRecord,
  sortRecords,
} from '../../utils/job-record.js'

async function getRecordContext(userId: string) {
  const [records, reminderReads] = await Promise.all([
    prisma.jobRecord.findMany({
      where: { userId },
    }),
    prisma.reminderRead.findMany({
      where: { userId },
      select: { reminderId: true },
    }),
  ])

  return {
    records: records.map(serializeRecord),
    readIds: reminderReads.map((item) => item.reminderId),
  }
}

export async function getDashboardSummary(userId: string) {
  const { records, readIds } = await getRecordContext(userId)
  const reminders = buildReminders(records, readIds)

  return {
    statistics: computeStatistics(records),
    recentRecords: sortRecords(records, 'updatedAt', 'desc').slice(0, 6),
    upcomingSchedules: getUpcomingSchedules(records),
    reminders,
    unreadReminderCount: reminders.filter((item) => !item.isRead).length,
  }
}

export async function getCalendar(userId: string) {
  const { records } = await getRecordContext(userId)
  return buildCalendarEvents(records)
}

export async function getReminders(userId: string) {
  const { records, readIds } = await getRecordContext(userId)
  const reminders = buildReminders(records, readIds)

  return {
    items: reminders,
    unreadCount: reminders.filter((item) => !item.isRead).length,
  }
}

export async function markReminderRead(userId: string, reminderId: string) {
  const { records, readIds } = await getRecordContext(userId)
  const reminders = buildReminders(records, readIds)
  const target = reminders.find((item) => item.id === reminderId)

  if (!target) {
    throw new ApiError(404, '提醒不存在或已失效')
  }

  await prisma.reminderRead.upsert({
    where: {
      userId_reminderId: {
        userId,
        reminderId,
      },
    },
    update: {},
    create: {
      userId,
      reminderId,
    },
  })

  return {
    reminderId,
    isRead: true,
  }
}

export async function markAllRemindersRead(userId: string) {
  const { records, readIds } = await getRecordContext(userId)
  const reminders = buildReminders(records, readIds)
  const unreadReminderIds = reminders.filter((item) => !item.isRead).map((item) => item.id)

  if (!unreadReminderIds.length) {
    return {
      count: 0,
    }
  }

  await prisma.reminderRead.createMany({
    data: unreadReminderIds.map((reminderId) => ({
      userId,
      reminderId,
    })),
    skipDuplicates: true,
  })

  return {
    count: unreadReminderIds.length,
  }
}

