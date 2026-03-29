<script setup lang="ts">
import dayjs from 'dayjs'
import { computed, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import CalendarEventList from '../../components/calendar/CalendarEventList.vue'
import CalendarPanel from '../../components/calendar/CalendarPanel.vue'
import PageHeader from '../../components/common/PageHeader.vue'
import RecordFiltersBar from '../../components/record/RecordFiltersBar.vue'
import { useRecordStore } from '../../stores/record'
import { useUiStore } from '../../stores/ui'

const recordStore = useRecordStore()
const uiStore = useUiStore()

const { calendarEvents, filteredRecords } = storeToRefs(recordStore)

const currentMonth = ref(dayjs().startOf('month').format('YYYY-MM-DD'))
const selectedDate = ref(dayjs().format('YYYY-MM-DD'))

watch(
  calendarEvents,
  (events) => {
    if (!events.length) {
      return
    }

    if (!events.some((event) => event.date === selectedDate.value)) {
      selectedDate.value = events[0].date
      currentMonth.value = dayjs(events[0].date).startOf('month').format('YYYY-MM-DD')
    }
  },
  { immediate: true },
)

const selectedEvents = computed(() =>
  calendarEvents.value.filter((event) => event.date === selectedDate.value),
)

function handleSelectDate(value: string) {
  selectedDate.value = value
  currentMonth.value = dayjs(value).startOf('month').format('YYYY-MM-DD')
}

function handleMonthChange(value: string) {
  currentMonth.value = value
}
</script>

<template>
  <div class="page-stack">
    <PageHeader
      eyebrow="日历页"
      title="把笔试、面试、截止和跟进排进月历"
      description="当前月历只展示筛选后的记录，适合做时间管理和查看当天安排。"
    >
      <template #actions>
        <el-button @click="uiStore.openCreateForm()">新增安排</el-button>
      </template>
    </PageHeader>

    <RecordFiltersBar />

    <section class="section-panel calendar-note">
      <p class="eyebrow">视图说明</p>
      <h3>日历里当前共显示 {{ calendarEvents.length }} 个事件，来源于 {{ filteredRecords.length }} 条记录</h3>
      <p>点击日期可以看当天安排，点击事件标签则会直接打开对应的记录详情。</p>
    </section>

    <section class="calendar-layout">
      <CalendarPanel
        :month="currentMonth"
        :selected-date="selectedDate"
        :events="calendarEvents"
        @change-month="handleMonthChange"
        @open-record="uiStore.openDetail"
        @select-date="handleSelectDate"
      />

      <CalendarEventList
        :date="selectedDate"
        :events="selectedEvents"
        @open-record="uiStore.openDetail"
      />
    </section>
  </div>
</template>

<style scoped>
.calendar-note {
  display: grid;
  gap: 8px;
}

.calendar-note h3,
.calendar-note p:last-child {
  margin: 0;
}

.calendar-note p:last-child {
  color: var(--muted);
  line-height: 1.6;
}

.calendar-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(300px, 0.85fr);
  gap: 18px;
}

@media (max-width: 1100px) {
  .calendar-layout {
    grid-template-columns: 1fr;
  }
}
</style>
