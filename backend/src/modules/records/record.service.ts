import type { Prisma } from '@prisma/client'
import { prisma } from '../../lib/prisma.js'
import { ENDED_STATUSES } from '../../constants/job-record.js'
import { ApiError } from '../../utils/api-error.js'
import { getTodayDateString } from '../../utils/date.js'
import {
  buildDuplicatePayload,
  buildTimelineFromRecord,
  serializeRecord,
  sortRecords,
} from '../../utils/job-record.js'
import type {
  RecordListQuery,
  RecordPayloadInput,
  UpdateStatusInput,
} from './record.schema.js'

function buildRecordWhere(userId: string, query: RecordListQuery): Prisma.JobRecordWhereInput {
  const keyword = query.keyword.trim()
  const today = getTodayDateString()
  const conditions: Prisma.JobRecordWhereInput[] = [{ userId }]

  if (keyword) {
    conditions.push({
      OR: [
        { companyName: { contains: keyword } },
        { position: { contains: keyword } },
        { referralName: { contains: keyword } },
        { notes: { contains: keyword } },
      ],
    })
  }

  if (query.recruitType !== '全部') {
    conditions.push({ recruitType: query.recruitType })
  }

  if (query.status !== '全部') {
    conditions.push({ status: query.status })
  }

  if (query.ended === '进行中') {
    conditions.push({
      status: {
        notIn: [...ENDED_STATUSES],
      },
    })
  }

  if (query.ended === '已结束') {
    conditions.push({
      status: {
        in: [...ENDED_STATUSES],
      },
    })
  }

  if (query.followUp === '待跟进') {
    conditions.push(
      {
        nextFollowUpDate: {
          not: '',
          lte: today,
        },
      },
      {
        status: {
          notIn: [...ENDED_STATUSES],
        },
      },
    )
  }

  return {
    AND: conditions,
  }
}

async function getOwnedRecordOrThrow(userId: string, id: string) {
  const record = await prisma.jobRecord.findFirst({
    where: {
      id,
      userId,
    },
  })

  if (!record) {
    throw new ApiError(404, '记录不存在')
  }

  return record
}

export async function listRecords(userId: string, query: RecordListQuery) {
  const records = await prisma.jobRecord.findMany({
    where: buildRecordWhere(userId, query),
  })

  const sortedRecords = sortRecords(
    records.map(serializeRecord),
    query.sortBy,
    query.sortOrder,
  )

  const total = sortedRecords.length
  const totalPages = total === 0 ? 0 : Math.ceil(total / query.pageSize)
  const startIndex = (query.page - 1) * query.pageSize
  const items = sortedRecords.slice(startIndex, startIndex + query.pageSize)

  return {
    items,
    pagination: {
      total,
      page: query.page,
      pageSize: query.pageSize,
      totalPages,
    },
    filters: query,
  }
}

export async function getRecordDetail(userId: string, id: string) {
  const record = await getOwnedRecordOrThrow(userId, id)
  return serializeRecord(record)
}

export async function createRecord(userId: string, payload: RecordPayloadInput) {
  const record = await prisma.jobRecord.create({
    data: {
      userId,
      ...payload,
    },
  })

  return serializeRecord(record)
}

export async function updateRecord(userId: string, id: string, payload: RecordPayloadInput) {
  await getOwnedRecordOrThrow(userId, id)

  const record = await prisma.jobRecord.update({
    where: { id },
    data: payload,
  })

  return serializeRecord(record)
}

export async function updateRecordStatus(userId: string, id: string, payload: UpdateStatusInput) {
  await getOwnedRecordOrThrow(userId, id)

  const record = await prisma.jobRecord.update({
    where: { id },
    data: {
      status: payload.status,
    },
  })

  return serializeRecord(record)
}

export async function deleteRecord(userId: string, id: string) {
  await getOwnedRecordOrThrow(userId, id)

  await prisma.jobRecord.delete({
    where: { id },
  })
}

export async function duplicateRecord(userId: string, id: string) {
  const source = await getOwnedRecordOrThrow(userId, id)

  const record = await prisma.jobRecord.create({
    data: {
      userId,
      ...buildDuplicatePayload(serializeRecord(source)),
    },
  })

  return serializeRecord(record)
}

export async function getRecordTimeline(userId: string, id: string) {
  const record = await getOwnedRecordOrThrow(userId, id)
  return buildTimelineFromRecord(serializeRecord(record))
}
