import dayjs from 'dayjs'
import { STATUS_META } from '../constants/status'
import type {
  JobRecord,
  RecordFilters,
  RecordFormPayload,
  SortField,
  StatisticCard,
} from '../types/record'
import { compareDateValue, daysDiff, isTodayOrPast } from './date'

export const DEFAULT_FILTERS: RecordFilters = {
  keyword: '',
  recruitType: '全部',
  status: '全部',
  ended: '全部',
  followUp: '全部',
  sortBy: 'updatedAt',
  sortOrder: 'desc',
}

export function createEmptyForm(): RecordFormPayload {
  return {
    companyName: '',
    recruitType: '实习',
    position: '',
    applyDate: dayjs().format('YYYY-MM-DD'),
    assessmentDate: '',
    writtenTestDate: '',
    firstInterviewDate: '',
    secondInterviewDate: '',
    thirdInterviewDate: '',
    hrInterviewDate: '',
    resultDate: '',
    status: '已投递',
    referralName: '',
    applyLink: '',
    deadlineDate: '',
    nextFollowUpDate: '',
    notes: '',
  }
}

export function normalizeFilters(filters?: Partial<RecordFilters>): RecordFilters {
  return {
    ...DEFAULT_FILTERS,
    ...filters,
  }
}

export function generateId() {
  return `record-${Math.random().toString(36).slice(2, 10)}-${Date.now()}`
}

export function isEndedRecord(record: JobRecord) {
  return STATUS_META[record.status].ended
}

export function applyRecordFilters(records: JobRecord[], filters: RecordFilters) {
  const keyword = filters.keyword.trim().toLowerCase()

  return [...records]
    .filter((record) => {
      if (keyword) {
        const haystack = [
          record.companyName,
          record.position,
          record.referralName,
          record.notes,
        ]
          .join(' ')
          .toLowerCase()

        if (!haystack.includes(keyword)) {
          return false
        }
      }

      if (filters.recruitType !== '全部' && record.recruitType !== filters.recruitType) {
        return false
      }

      if (filters.status !== '全部' && record.status !== filters.status) {
        return false
      }

      if (filters.ended === '进行中' && isEndedRecord(record)) {
        return false
      }

      if (filters.ended === '已结束' && !isEndedRecord(record)) {
        return false
      }

      if (
        filters.followUp === '待跟进' &&
        (!record.nextFollowUpDate || isEndedRecord(record) || !isTodayOrPast(record.nextFollowUpDate))
      ) {
        return false
      }

      return true
    })
    .sort((left, right) => compareSort(left, right, filters.sortBy, filters.sortOrder))
}

function compareSort(
  left: JobRecord,
  right: JobRecord,
  sortBy: SortField,
  sortOrder: RecordFilters['sortOrder'],
) {
  const factor = sortOrder === 'asc' ? 1 : -1
  const leftField = sortBy === 'updatedAt' ? left.updatedAt : left[sortBy]
  const rightField = sortBy === 'updatedAt' ? right.updatedAt : right[sortBy]

  if (!leftField && !rightField) {
    return 0
  }

  if (!leftField) {
    return 1
  }

  if (!rightField) {
    return -1
  }

  const leftValue = sortBy === 'updatedAt' ? dayjs(left.updatedAt).valueOf() : compareDateValue(left[sortBy])
  const rightValue =
    sortBy === 'updatedAt' ? dayjs(right.updatedAt).valueOf() : compareDateValue(right[sortBy])

  return (leftValue - rightValue) * factor
}

export function computeStatistics(records: JobRecord[]): StatisticCard[] {
  const activeCount = records.filter((record) => !isEndedRecord(record)).length
  const endedCount = records.length - activeCount
  const offerCount = records.filter((record) => record.status === '已OC').length
  const rejectedCount = records.filter((record) => record.status === '已拒绝').length
  const weekStart = dayjs().startOf('week')
  const weekNewCount = records.filter((record) => dayjs(record.applyDate).isAfter(weekStart.subtract(1, 'millisecond'))).length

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

export interface ScheduleItem {
  id: string
  recordId: string
  label: string
  date: string
  companyName: string
  position: string
  status: JobRecord['status']
  relativeText: string
}

export function getUpcomingSchedules(records: JobRecord[]) {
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

    fields.forEach((field) => {
      if (!field.value) {
        return
      }

      const diff = daysDiff(field.value)
      if (diff < -2 || diff > 14) {
        return
      }

      items.push({
        id: `${record.id}-${field.label}-${field.value}`,
        recordId: record.id,
        label: field.label,
        date: field.value,
        companyName: record.companyName,
        position: record.position,
        status: record.status,
        relativeText: diff === 0 ? '今天' : diff === 1 ? '明天' : diff > 1 ? `${diff} 天后` : `${Math.abs(diff)} 天前`,
      })
    })
  }

  return items.sort((left, right) => compareDateValue(left.date) - compareDateValue(right.date)).slice(0, 8)
}

export function buildDuplicatePayload(record: JobRecord): RecordFormPayload {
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
