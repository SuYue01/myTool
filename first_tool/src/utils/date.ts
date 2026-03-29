import dayjs from 'dayjs'

export function formatDate(date: string, fallback = '未设置') {
  return date ? dayjs(date).format('YYYY.MM.DD') : fallback
}

export function formatDateTime(date: string) {
  return dayjs(date).format('YYYY.MM.DD HH:mm')
}

export function isSameDay(left: string, right: string) {
  return dayjs(left).format('YYYY-MM-DD') === dayjs(right).format('YYYY-MM-DD')
}

export function daysDiff(target: string, base = dayjs().format('YYYY-MM-DD')) {
  return dayjs(target).startOf('day').diff(dayjs(base).startOf('day'), 'day')
}

export function isTodayOrPast(date: string) {
  return daysDiff(date) <= 0
}

export function isTomorrow(date: string) {
  return daysDiff(date) === 1
}

export function getRelativeText(date: string) {
  if (!date) {
    return '未安排'
  }

  const diff = daysDiff(date)

  if (diff === 0) {
    return '今天'
  }

  if (diff === 1) {
    return '明天'
  }

  if (diff > 1) {
    return `${diff} 天后`
  }

  return `${Math.abs(diff)} 天前`
}

export function compareDateValue(date: string) {
  return date ? dayjs(date).valueOf() : 0
}
