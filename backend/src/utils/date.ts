import dayjs from 'dayjs'

export function compareDateValue(date: string) {
  return date ? dayjs(date).valueOf() : 0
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

export function getTodayDateString() {
  return dayjs().format('YYYY-MM-DD')
}

