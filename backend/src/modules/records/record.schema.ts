import { z } from 'zod'
import {
  DATE_ONLY_REGEX,
  ENDED_FILTERS,
  FOLLOW_UP_FILTERS,
  JOB_STATUSES,
  RECRUIT_TYPES,
  SORT_FIELDS,
  SORT_ORDERS,
} from '../../constants/job-record.js'

const optionalDateSchema = z
  .string()
  .trim()
  .refine((value) => value === '' || DATE_ONLY_REGEX.test(value), '日期格式必须为 YYYY-MM-DD 或空字符串')

const urlSchema = z
  .string()
  .trim()
  .max(2000, '链接长度不能超过 2000 个字符')
  .refine((value) => value === '' || z.string().url().safeParse(value).success, '投递链接格式不正确')

export const recordPayloadSchema = z.object({
  companyName: z.string().trim().min(1, '公司名称不能为空').max(100, '公司名称不能超过 100 个字符'),
  recruitType: z.enum(RECRUIT_TYPES),
  position: z.string().trim().min(1, '岗位名称不能为空').max(100, '岗位名称不能超过 100 个字符'),
  applyDate: z.string().trim().regex(DATE_ONLY_REGEX, '投递日期格式必须为 YYYY-MM-DD'),
  assessmentDate: optionalDateSchema,
  writtenTestDate: optionalDateSchema,
  firstInterviewDate: optionalDateSchema,
  secondInterviewDate: optionalDateSchema,
  thirdInterviewDate: optionalDateSchema,
  hrInterviewDate: optionalDateSchema,
  resultDate: optionalDateSchema,
  status: z.enum(JOB_STATUSES),
  referralName: z.string().trim().max(100, '内推人字段不能超过 100 个字符'),
  applyLink: urlSchema,
  deadlineDate: optionalDateSchema,
  nextFollowUpDate: optionalDateSchema,
  notes: z.string().trim().max(5000, '备注长度不能超过 5000 个字符'),
})

const numberFromQuery = (fallback: number, min: number, max: number) =>
  z.preprocess((value) => {
    if (value === undefined || value === null || value === '') {
      return fallback
    }

    if (typeof value === 'string') {
      return Number(value)
    }

    return value
  }, z.number().int().min(min).max(max))

export const listRecordQuerySchema = z.object({
  keyword: z.string().trim().optional().default(''),
  recruitType: z.union([z.literal('全部'), z.enum(RECRUIT_TYPES)]).optional().default('全部'),
  status: z.union([z.literal('全部'), z.enum(JOB_STATUSES)]).optional().default('全部'),
  ended: z.enum(ENDED_FILTERS).optional().default('全部'),
  followUp: z.enum(FOLLOW_UP_FILTERS).optional().default('全部'),
  sortBy: z.enum(SORT_FIELDS).optional().default('updatedAt'),
  sortOrder: z.enum(SORT_ORDERS).optional().default('desc'),
  page: numberFromQuery(1, 1, 100000),
  pageSize: numberFromQuery(10, 1, 100),
})

export const idParamSchema = z.object({
  id: z.string().trim().min(1, '记录 ID 不能为空'),
})

export const updateStatusSchema = z.object({
  status: z.enum(JOB_STATUSES),
})

export type RecordPayloadInput = z.infer<typeof recordPayloadSchema>
export type RecordListQuery = z.infer<typeof listRecordQuerySchema>
export type UpdateStatusInput = z.infer<typeof updateStatusSchema>

