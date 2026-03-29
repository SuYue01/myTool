import type { JobRecord, User } from '@prisma/client'
import dayjs from 'dayjs'
import {
  STATUS_META,
  type JobStatus,
  type SortField,
  type SortOrder,
} from '../constants/job-record.js'
import { compareDateValue, daysDiff, isTodayOrPast, isTomorrow } from './date.js'

export interface UserDto {
  id: string
  email: string
  displayName: string | null
  createdAt: string
  updatedAt: string
}

export interface JobRecordDto {
  id: string
  companyName: string
  recruitType: string
  position: string
  applyDate: string
  assessmentDate: string
  writtenTestDate: string
  firstInterviewDate: string
  secondInterviewDate: string
  thirdInterviewDate: string
  hrInterviewDate: string
  resultDate: string
  status: string
  referralName: string
  applyLink: string
  deadlineDate: string
  nextFollowUpDate: string
  notes: string
  createdAt: string
  updatedAt: string
}

export interface StatisticCard {
  label: string
  value: number
  hint: string
  tone: 'sky' | 'mint' | 'lemon' | 'peach' | 'rose'
}

export interface ReminderItem {
  id: string
  recordId: string
  type: 'interview' | 'deadline' | 'follow-up'
  title: string
  message: string
  date: string
  level: 'high' | 'medium' | 'low'
  isRead: boolean
}

export interface TimelineItem {
  id: string
  label: string
  date: string
  helper: string
  highlight: boolean
}

export interface CalendarEvent {
  id: string
  recordId: string
  date: string
  title: string
  type: '测评' | '笔试' | '一面' | '二面' | '三面' | 'HR面' | '截止' | '跟进'
  tone: 'sky' | 'rose' | 'lemon' | 'mint' | 'peach' | 'ink'
}

export interface ScheduleItem {
  id: string
  recordId: string
  label: string
  date: string
  companyName: string
  position: string
  status: string
  relativeText: string
}

export function serializeUser(user: User): UserDto {
  return {
    id: user.id,
    email: user.email,
    displayName: user.displayName,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
  }
}

export function serializeRecord(record: JobRecord): JobRecordDto {
  return {
    id: record.id,
    companyName: record.companyName,
    recruitType: record.recruitType,
    position: record.position,
    applyDate: record.applyDate,
    assessmentDate: record.assessmentDate,
    writtenTestDate: record.writtenTestDate,
    firstInterviewDate: record.firstInterviewDate,
    secondInterviewDate: record.secondInterviewDate,
    thirdInterviewDate: record.thirdInterviewDate,
    hrInterviewDate: record.hrInterviewDate,
    resultDate: record.resultDate,
    status: record.status,
    referralName: record.referralName,
    applyLink: record.applyLink,
    deadlineDate: record.deadlineDate,
    nextFollowUpDate: record.nextFollowUpDate,
    notes: record.notes,
    createdAt: record.createdAt.toISOString(),
    updatedAt: record.updatedAt.toISOString(),
  }
}

export function isEndedRecord(record: Pick<JobRecordDto, 'status'>) {
  return STATUS_META[record.status as JobStatus]?.ended ?? false
}

export function sortRecords(records: JobRecordDto[], sortBy: SortField, sortOrder: SortOrder) {
  return [...records].sort((left, right) => compareSort(left, right, sortBy, sortOrder))
}

function compareSort(
  left: JobRecordDto,
  right: JobRecordDto,
  sortBy: SortField,
  sortOrder: SortOrder,
) {
  const factor = sortOrder === 'asc' ? 1 : -1
  const leftField = left[sortBy]
  const rightField = right[sortBy]

  if (!leftField && !rightField) {
    return 0
  }

  if (!leftField) {
    return 1
  }

  if (!rightField) {
    return -1
  }

  const leftValue =
    sortBy === 'updatedAt' ? dayjs(left.updatedAt).valueOf() : compareDateValue(String(leftField))
  const rightValue =
    sortBy === 'updatedAt' ? dayjs(right.updatedAt).valueOf() : compareDateValue(String(rightField))

  return (leftValue - rightValue) * factor
}

export function computeStatistics(records: JobRecordDto[]): StatisticCard[] {
  const activeCount = records.filter((record) => !isEndedRecord(record)).length
  const endedCount = records.length - activeCount
  const offerCount = records.filter((record) => record.status === '已OC').length
  const rejectedCount = records.filter((record) => record.status === '已拒绝').length
  const weekStart = dayjs().startOf('week')
  const weekNewCount = records.filter((record) =>
    dayjs(record.applyDate).isAfter(weekStart.subtract(1, 'millisecond')),
  ).length

  return [
    {
      label: '总投递数',
      value: records.length,
      hint: '所有已记录岗位',
      tone: 'sky',
    },
    {
      label: '进行中',
      value: activeCount,
      hint: '仍在推进的机会',
      tone: 'lemon',
    },
    {
      label: '已结束',
      value: endedCount,
      hint: '已归档或已结束',
      tone: 'peach',
    },
    {
      label: '已 OC',
      value: offerCount,
      hint: '已拿到 offer',
      tone: 'mint',
    },
    {
      label: '已拒绝',
      value: rejectedCount,
      hint: '未通过或放弃',
      tone: 'rose',
    },
    {
      label: '本周新增',
      value: weekNewCount,
      hint: '本周新投递岗位',
      tone: 'sky',
    },
  ]
}

export function getUpcomingSchedules(records: JobRecordDto[]) {
  const items: ScheduleItem[] = []

  for (const record of records) {
    const fields: Array<{ label: string; value: string }> = [
      { label: '测评', value: record.assessmentDate },
      { label: '笔试', value: record.writtenTestDate },
      { label: '一面', value: record.firstInterviewDate },
      { label: '二面', value: record.secondInterviewDate },
      { label: '三面', value: record.thirdInterviewDate },
      { label: 'HR面', value: record.hrInterviewDate },
      { label: '截止', value: record.deadlineDate },
      { label: '跟进', value: record.nextFollowUpDate },
    ]

    for (const field of fields) {
      if (!field.value) {
        continue
      }

      const diff = daysDiff(field.value)
      if (diff < -2 || diff > 14) {
        continue
      }

      items.push({
        id: `${record.id}-${field.label}-${field.value}`,
        recordId: record.id,
        label: field.label,
        date: field.value,
        companyName: record.companyName,
        position: record.position,
        status: record.status,
        relativeText:
          diff === 0
            ? '今天'
            : diff === 1
              ? '明天'
              : diff > 1
                ? `${diff} 天后`
                : `${Math.abs(diff)} 天前`,
      })
    }
  }

  return items
    .sort((left, right) => compareDateValue(left.date) - compareDateValue(right.date))
    .slice(0, 8)
}

export function buildReminders(records: JobRecordDto[], readIds: string[]) {
  const reminders: ReminderItem[] = []

  for (const record of records) {
    const interviewFields: Array<{ label: string; value: string }> = [
      { label: '一面', value: record.firstInterviewDate },
      { label: '二面', value: record.secondInterviewDate },
      { label: '三面', value: record.thirdInterviewDate },
      { label: 'HR面', value: record.hrInterviewDate },
    ]

    for (const field of interviewFields) {
      if (field.value && isTomorrow(field.value)) {
        const id = `${record.id}-${field.label}-tomorrow`
        reminders.push({
          id,
          recordId: record.id,
          type: 'interview',
          title: `${record.companyName} 明天有${field.label}`,
          message: `${record.position} 将在明天进入 ${field.label}，今晚可以再过一遍项目亮点。`,
          date: field.value,
          level: 'high',
          isRead: readIds.includes(id),
        })
      }
    }

    if (record.deadlineDate) {
      const diff = daysDiff(record.deadlineDate)
      if (diff >= 0 && diff <= 3) {
        const id = `${record.id}-deadline-close`
        reminders.push({
          id,
          recordId: record.id,
          type: 'deadline',
          title: `${record.companyName} 即将截止`,
          message: `${record.position} 距离截止还有 ${diff} 天，建议尽快补充投递材料。`,
          date: record.deadlineDate,
          level: diff <= 1 ? 'high' : 'medium',
          isRead: readIds.includes(id),
        })
      }
    }

    if (record.nextFollowUpDate && !isEndedRecord(record) && isTodayOrPast(record.nextFollowUpDate)) {
      const id = `${record.id}-follow-up-due`
      reminders.push({
        id,
        recordId: record.id,
        type: 'follow-up',
        title: `${record.companyName} 需要跟进`,
        message: `${record.position} 已到跟进时间，可以发邮件、问进度或更新记录。`,
        date: record.nextFollowUpDate,
        level: 'medium',
        isRead: readIds.includes(id),
      })
    }
  }

  return reminders.sort((left, right) => {
    const levelOrder = { high: 0, medium: 1, low: 2 }

    if (levelOrder[left.level] !== levelOrder[right.level]) {
      return levelOrder[left.level] - levelOrder[right.level]
    }

    return left.date.localeCompare(right.date)
  })
}

export function buildCalendarEvents(records: JobRecordDto[]) {
  const fieldMeta: Array<{
    key:
      | 'assessmentDate'
      | 'writtenTestDate'
      | 'firstInterviewDate'
      | 'secondInterviewDate'
      | 'thirdInterviewDate'
      | 'hrInterviewDate'
      | 'deadlineDate'
      | 'nextFollowUpDate'
    type: CalendarEvent['type']
    tone: CalendarEvent['tone']
  }> = [
    { key: 'assessmentDate', type: '测评', tone: 'sky' },
    { key: 'writtenTestDate', type: '笔试', tone: 'lemon' },
    { key: 'firstInterviewDate', type: '一面', tone: 'rose' },
    { key: 'secondInterviewDate', type: '二面', tone: 'rose' },
    { key: 'thirdInterviewDate', type: '三面', tone: 'rose' },
    { key: 'hrInterviewDate', type: 'HR面', tone: 'peach' },
    { key: 'deadlineDate', type: '截止', tone: 'ink' },
    { key: 'nextFollowUpDate', type: '跟进', tone: 'mint' },
  ]

  return records.flatMap((record) =>
    fieldMeta
      .filter((meta) => Boolean(record[meta.key]))
      .map((meta) => ({
        id: `${record.id}-${meta.key}-${record[meta.key]}`,
        recordId: record.id,
        date: record[meta.key],
        title: `${record.companyName} · ${meta.type}`,
        type: meta.type,
        tone: meta.tone,
      })),
  )
}

export function buildTimelineFromRecord(record: JobRecordDto) {
  const timelineFields: Array<{
    key:
      | 'applyDate'
      | 'assessmentDate'
      | 'writtenTestDate'
      | 'firstInterviewDate'
      | 'secondInterviewDate'
      | 'thirdInterviewDate'
      | 'hrInterviewDate'
      | 'resultDate'
      | 'nextFollowUpDate'
    label: string
    helper: string
  }> = [
    { key: 'applyDate', label: '投递', helper: '投递动作已记录' },
    { key: 'assessmentDate', label: '测评', helper: '在线测评或性格测试' },
    { key: 'writtenTestDate', label: '笔试', helper: '笔试安排' },
    { key: 'firstInterviewDate', label: '一面', helper: '第一轮面试' },
    { key: 'secondInterviewDate', label: '二面', helper: '第二轮面试' },
    { key: 'thirdInterviewDate', label: '三面', helper: '第三轮面试' },
    { key: 'hrInterviewDate', label: 'HR面', helper: 'HR 沟通或综合面' },
    { key: 'resultDate', label: '结果反馈', helper: '最终结果或通知' },
    { key: 'nextFollowUpDate', label: '下次跟进', helper: '提醒自己继续推进' },
  ]

  return timelineFields
    .filter((field) => Boolean(record[field.key]))
    .map((field) => ({
      id: `${record.id}-${field.key}`,
      label: field.label,
      date: record[field.key],
      helper: field.helper,
      highlight: field.label.includes('面') || field.label === '结果反馈',
    }))
    .sort((left, right) => compareDateValue(left.date) - compareDateValue(right.date))
}

export function buildDuplicatePayload(record: JobRecordDto) {
  return {
    companyName: `${record.companyName}（复制）`,
    recruitType: record.recruitType,
    position: record.position,
    applyDate: dayjs().format('YYYY-MM-DD'),
    assessmentDate: '',
    writtenTestDate: '',
    firstInterviewDate: '',
    secondInterviewDate: '',
    thirdInterviewDate: '',
    hrInterviewDate: '',
    resultDate: '',
    status: '已投递',
    referralName: record.referralName,
    applyLink: record.applyLink,
    deadlineDate: record.deadlineDate,
    nextFollowUpDate: '',
    notes: record.notes,
  }
}

