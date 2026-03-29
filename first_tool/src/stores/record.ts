import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { createDemoRecords } from '../constants/mock'
import { STORAGE_KEYS } from '../constants/storage'
import type { JobRecord, RecordFilters, RecordFormPayload } from '../types/record'
import { buildCalendarEvents } from '../utils/calendar'
import { buildReminders } from '../utils/reminder'
import {
  DEFAULT_FILTERS,
  applyRecordFilters,
  buildDuplicatePayload,
  computeStatistics,
  createEmptyForm,
  generateId,
  getUpcomingSchedules,
  normalizeFilters,
} from '../utils/record'
import { readStorage, writeStorage } from '../utils/storage'

export const useRecordStore = defineStore('record', () => {
  const records = ref<JobRecord[]>(readStorage(STORAGE_KEYS.records, createDemoRecords()))
  const filters = ref<RecordFilters>(normalizeFilters(readStorage(STORAGE_KEYS.filters, DEFAULT_FILTERS)))
  const readReminderIds = ref<string[]>(readStorage(STORAGE_KEYS.readReminders, []))

  if (!records.value.length) {
    records.value = createDemoRecords()
  }

  watch(
    records,
    (value) => {
      writeStorage(STORAGE_KEYS.records, value)
    },
    { deep: true },
  )

  watch(
    filters,
    (value) => {
      writeStorage(STORAGE_KEYS.filters, value)
    },
    { deep: true },
  )

  watch(
    readReminderIds,
    (value) => {
      writeStorage(STORAGE_KEYS.readReminders, value)
    },
    { deep: true },
  )

  const filteredRecords = computed(() => applyRecordFilters(records.value, filters.value))
  const statistics = computed(() => computeStatistics(records.value))
  const reminders = computed(() => buildReminders(records.value, readReminderIds.value))
  const unreadReminders = computed(() => reminders.value.filter((item) => !item.isRead))
  const calendarEvents = computed(() => buildCalendarEvents(filteredRecords.value))
  const recentRecords = computed(() => [...records.value].sort((left, right) => right.updatedAt.localeCompare(left.updatedAt)).slice(0, 6))
  const upcomingSchedules = computed(() => getUpcomingSchedules(records.value))

  function createRecord(payload: RecordFormPayload) {
    const now = new Date().toISOString()

    records.value.unshift({
      id: generateId(),
      ...payload,
      createdAt: now,
      updatedAt: now,
    })
  }

  function updateRecord(id: string, payload: RecordFormPayload) {
    records.value = records.value.map((record) =>
      record.id === id
        ? {
            ...record,
            ...payload,
            updatedAt: new Date().toISOString(),
          }
        : record,
    )
  }

  function deleteRecord(id: string) {
    records.value = records.value.filter((record) => record.id !== id)
  }

  function updateRecordStatus(id: string, status: JobRecord['status']) {
    const target = records.value.find((record) => record.id === id)

    if (!target) {
      return
    }

    target.status = status
    target.updatedAt = new Date().toISOString()
  }

  function duplicateRecord(id: string) {
    const source = records.value.find((record) => record.id === id)
    if (!source) {
      return
    }

    createRecord(buildDuplicatePayload(source))
  }

  function setFilters(patch: Partial<RecordFilters>) {
    filters.value = {
      ...filters.value,
      ...patch,
    }
  }

  function resetFilters() {
    filters.value = { ...DEFAULT_FILTERS }
  }

  function getRecordById(id: string | null) {
    return records.value.find((record) => record.id === id) ?? null
  }

  function markReminderRead(id: string) {
    if (!readReminderIds.value.includes(id)) {
      readReminderIds.value = [...readReminderIds.value, id]
    }
  }

  function markAllRemindersRead() {
    readReminderIds.value = reminders.value.map((item) => item.id)
  }

  return {
    calendarEvents,
    createEmptyForm,
    createRecord,
    deleteRecord,
    duplicateRecord,
    filteredRecords,
    filters,
    getRecordById,
    markAllRemindersRead,
    markReminderRead,
    readReminderIds,
    recentRecords,
    records,
    reminders,
    resetFilters,
    setFilters,
    statistics,
    unreadReminders,
    upcomingSchedules,
    updateRecord,
    updateRecordStatus,
  }
})
