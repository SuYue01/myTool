import type { CalendarEvent, JobRecord } from '../types/record'

const FIELD_META: Array<{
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

export function buildCalendarEvents(records: JobRecord[]): CalendarEvent[] {
  return records.flatMap((record) =>
    FIELD_META.filter((meta) => Boolean(record[meta.key])).map((meta) => ({
      id: `${record.id}-${meta.key}-${record[meta.key]}`,
      recordId: record.id,
      date: record[meta.key],
      title: `${record.companyName} · ${meta.type}`,
      type: meta.type,
      tone: meta.tone,
    })),
  )
}
