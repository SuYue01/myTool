export type RecruitType = '实习' | '秋招' | '春招' | '社招' | '人才库'

export type JobStatus =
  | '已投递'
  | '待测评'
  | '待笔试'
  | '笔试通过'
  | '一面中'
  | '二面中'
  | '三面中'
  | 'HR面中'
  | '待结果'
  | '已OC'
  | '已拒绝'
  | '已结束'

export type SortField =
  | 'updatedAt'
  | 'applyDate'
  | 'deadlineDate'
  | 'nextFollowUpDate'

export type SortOrder = 'asc' | 'desc'

export type EndedFilter = '全部' | '进行中' | '已结束'

export type FollowUpFilter = '全部' | '待跟进'

export interface JobRecord {
  id: string
  companyName: string
  recruitType: RecruitType
  position: string
  applyDate: string
  assessmentDate: string
  writtenTestDate: string
  firstInterviewDate: string
  secondInterviewDate: string
  thirdInterviewDate: string
  hrInterviewDate: string
  resultDate: string
  status: JobStatus
  referralName: string
  applyLink: string
  deadlineDate: string
  nextFollowUpDate: string
  notes: string
  createdAt: string
  updatedAt: string
}

export interface RecordFormPayload {
  companyName: string
  recruitType: RecruitType
  position: string
  applyDate: string
  assessmentDate: string
  writtenTestDate: string
  firstInterviewDate: string
  secondInterviewDate: string
  thirdInterviewDate: string
  hrInterviewDate: string
  resultDate: string
  status: JobStatus
  referralName: string
  applyLink: string
  deadlineDate: string
  nextFollowUpDate: string
  notes: string
}

export interface RecordFilters {
  keyword: string
  recruitType: '全部' | RecruitType
  status: '全部' | JobStatus
  ended: EndedFilter
  followUp: FollowUpFilter
  sortBy: SortField
  sortOrder: SortOrder
}

export type ReminderType = 'interview' | 'deadline' | 'follow-up'

export interface ReminderItem {
  id: string
  recordId: string
  type: ReminderType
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

export type CalendarEventType =
  | '测评'
  | '笔试'
  | '一面'
  | '二面'
  | '三面'
  | 'HR面'
  | '截止'
  | '跟进'

export interface CalendarEvent {
  id: string
  recordId: string
  date: string
  title: string
  type: CalendarEventType
  tone: 'sky' | 'rose' | 'lemon' | 'mint' | 'peach' | 'ink'
}

export interface StatisticCard {
  label: string
  value: number
  hint: string
  tone: 'sky' | 'mint' | 'lemon' | 'peach' | 'rose'
}
