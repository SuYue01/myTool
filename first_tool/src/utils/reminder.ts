import { STATUS_META } from '../constants/status'
import type { JobRecord, ReminderItem } from '../types/record'
import { daysDiff, isTomorrow, isTodayOrPast } from './date'

export function buildReminders(records: JobRecord[], readIds: string[]): ReminderItem[] {
  const reminders: ReminderItem[] = []

  records.forEach((record) => {
    const interviewFields: Array<{ label: string; value: string }> = [
      { label: '一面', value: record.firstInterviewDate },
      { label: '二面', value: record.secondInterviewDate },
      { label: '三面', value: record.thirdInterviewDate },
      { label: 'HR面', value: record.hrInterviewDate },
    ]

    interviewFields.forEach((field) => {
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
    })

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

    if (
      record.nextFollowUpDate &&
      !STATUS_META[record.status].ended &&
      isTodayOrPast(record.nextFollowUpDate)
    ) {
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
  })

  return reminders.sort((left, right) => {
    const levelOrder = { high: 0, medium: 1, low: 2 }
    if (levelOrder[left.level] !== levelOrder[right.level]) {
      return levelOrder[left.level] - levelOrder[right.level]
    }

    return left.date.localeCompare(right.date)
  })
}
