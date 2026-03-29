import type { JobStatus } from '../types/record'

export interface StatusMeta {
  label: JobStatus
  tone: 'sky' | 'mint' | 'lemon' | 'peach' | 'rose' | 'ink'
  ended: boolean
  hint: string
}

export const STATUS_OPTIONS: JobStatus[] = [
  '已投递',
  '待测评',
  '待笔试',
  '笔试通过',
  '一面中',
  '二面中',
  '三面中',
  'HR面中',
  '待结果',
  '已OC',
  '已拒绝',
  '已结束',
]

export const STATUS_META: Record<JobStatus, StatusMeta> = {
  已投递: {
    label: '已投递',
    tone: 'sky',
    ended: false,
    hint: '已完成简历投递，等待下一步动作。',
  },
  待测评: {
    label: '待测评',
    tone: 'lemon',
    ended: false,
    hint: '需要安排在线测评或性格测试。',
  },
  待笔试: {
    label: '待笔试',
    tone: 'peach',
    ended: false,
    hint: '已收到笔试通知，近期要准备。',
  },
  笔试通过: {
    label: '笔试通过',
    tone: 'mint',
    ended: false,
    hint: '笔试阶段通过，通常会进入面试流程。',
  },
  一面中: {
    label: '一面中',
    tone: 'rose',
    ended: false,
    hint: '正在推进第一轮面试。',
  },
  二面中: {
    label: '二面中',
    tone: 'rose',
    ended: false,
    hint: '正在推进第二轮面试。',
  },
  三面中: {
    label: '三面中',
    tone: 'rose',
    ended: false,
    hint: '正在推进第三轮面试。',
  },
  HR面中: {
    label: 'HR面中',
    tone: 'peach',
    ended: false,
    hint: '已进入 HR 面阶段，接近尾声。',
  },
  待结果: {
    label: '待结果',
    tone: 'lemon',
    ended: false,
    hint: '流程已推进完成，等待反馈结果。',
  },
  已OC: {
    label: '已OC',
    tone: 'mint',
    ended: true,
    hint: '已收到 offer call 或正式录用。',
  },
  已拒绝: {
    label: '已拒绝',
    tone: 'ink',
    ended: true,
    hint: '该投递已被拒绝或未通过。',
  },
  已结束: {
    label: '已结束',
    tone: 'ink',
    ended: true,
    hint: '流程结束，通常用于主动停止或归档。',
  },
}
