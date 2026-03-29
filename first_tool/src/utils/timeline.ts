import { compareDateValue } from './date'
import type { JobRecord, TimelineItem } from '../types/record'

const TIMELINE_FIELDS: Array<{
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

export function buildTimelineFromRecord(record: JobRecord): TimelineItem[] {
  return TIMELINE_FIELDS.filter((field) => Boolean(record[field.key]))
    .map((field) => ({
      id: `${record.id}-${field.key}`,
      label: field.label,
      date: record[field.key],
      helper: field.helper,
      highlight: field.label.includes('面') || field.label === '结果反馈',
    }))
    .sort((left, right) => compareDateValue(left.date) - compareDateValue(right.date))
}
