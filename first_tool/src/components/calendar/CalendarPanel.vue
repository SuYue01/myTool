<script setup lang="ts">
import dayjs, { type Dayjs } from 'dayjs'
import { computed } from 'vue'
import type { CalendarEvent } from '../../types/record'

const props = defineProps<{
  month: string
  selectedDate: string
  events: CalendarEvent[]
}>()

const emit = defineEmits<{
  (event: 'change-month', value: string): void
  (event: 'select-date', value: string): void
  (event: 'open-record', value: string): void
}>()

const weekLabels = ['一', '二', '三', '四', '五', '六', '日']

const monthAnchor = computed(() => dayjs(props.month).startOf('month'))
const monthLabel = computed(() => monthAnchor.value.format('YYYY 年 M 月'))
const eventsMap = computed(() => {
  const map = new Map<string, CalendarEvent[]>()

  props.events.forEach((event) => {
    const list = map.get(event.date) ?? []
    list.push(event)
    map.set(event.date, list)
  })

  return map
})

const cells = computed(() => {
  const result: Array<{
    date: string
    day: number
    isCurrentMonth: boolean
    isToday: boolean
    isSelected: boolean
    events: CalendarEvent[]
  }> = []

  const start = getGridStart(monthAnchor.value)

  for (let index = 0; index < 42; index += 1) {
    const cursor = start.add(index, 'day')
    const key = cursor.format('YYYY-MM-DD')

    result.push({
      date: key,
      day: cursor.date(),
      isCurrentMonth: cursor.month() === monthAnchor.value.month(),
      isToday: key === dayjs().format('YYYY-MM-DD'),
      isSelected: key === props.selectedDate,
      events: eventsMap.value.get(key) ?? [],
    })
  }

  return result
})

function getGridStart(anchor: Dayjs) {
  const weekday = anchor.day()
  const offset = weekday === 0 ? 6 : weekday - 1
  return anchor.subtract(offset, 'day')
}

function shiftMonth(step: number) {
  emit('change-month', monthAnchor.value.add(step, 'month').format('YYYY-MM-DD'))
}

function goToday() {
  const today = dayjs().format('YYYY-MM-DD')
  emit('change-month', dayjs(today).startOf('month').format('YYYY-MM-DD'))
  emit('select-date', today)
}

function toneClass(tone: CalendarEvent['tone']) {
  return `event-pill--${tone}`
}
</script>

<template>
  <section class="section-panel calendar-panel">
    <div class="calendar-panel__head">
      <div>
        <p class="eyebrow">简化月历</p>
        <h3>{{ monthLabel }}</h3>
      </div>

      <div class="calendar-panel__actions">
        <el-button @click="shiftMonth(-1)">上个月</el-button>
        <el-button @click="goToday()">回到今天</el-button>
        <el-button @click="shiftMonth(1)">下个月</el-button>
      </div>
    </div>

    <div class="calendar-weekdays">
      <span v-for="item in weekLabels" :key="item">{{ item }}</span>
    </div>

    <div class="calendar-grid">
      <div
        v-for="cell in cells"
        :key="cell.date"
        class="calendar-cell"
        :class="{
          'is-current': cell.isCurrentMonth,
          'is-other': !cell.isCurrentMonth,
          'is-today': cell.isToday,
          'is-selected': cell.isSelected,
        }"
        role="button"
        tabindex="0"
        @click="emit('select-date', cell.date)"
        @keydown.enter="emit('select-date', cell.date)"
      >
        <div class="calendar-cell__head">
          <strong>{{ cell.day }}</strong>
          <small v-if="cell.events.length">{{ cell.events.length }} 条</small>
        </div>

        <div class="calendar-cell__events">
          <button
            v-for="event in cell.events.slice(0, 3)"
            :key="event.id"
            class="event-pill"
            :class="toneClass(event.tone)"
            @click.stop="emit('open-record', event.recordId)"
          >
            {{ event.type }}
          </button>
          <span v-if="cell.events.length > 3" class="calendar-cell__more">
            +{{ cell.events.length - 3 }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.calendar-panel {
  display: grid;
  gap: 16px;
}

.calendar-panel__head {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
}

.calendar-panel__head h3 {
  margin: 4px 0 0;
  font-family: var(--font-display);
  font-size: 1.7rem;
}

.calendar-panel__actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.calendar-weekdays,
.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 10px;
}

.calendar-weekdays span {
  text-align: center;
  font-weight: 800;
  color: var(--muted);
}

.calendar-cell {
  min-height: 126px;
  padding: 12px;
  border: 2px solid var(--ink);
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.74);
  display: grid;
  gap: 10px;
  align-content: start;
}

.calendar-cell.is-other {
  opacity: 0.5;
}

.calendar-cell.is-selected {
  transform: translate(-2px, -2px);
  box-shadow: 4px 4px 0 rgba(46, 42, 38, 0.12);
}

.calendar-cell.is-today {
  background: var(--lemon);
}

.calendar-cell__head {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  align-items: baseline;
}

.calendar-cell__head strong {
  font-size: 1.12rem;
}

.calendar-cell__head small,
.calendar-cell__more {
  color: var(--muted);
}

.calendar-cell__events {
  display: grid;
  gap: 6px;
}

.event-pill {
  width: 100%;
  padding: 6px 8px;
  border: 2px solid var(--ink);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  font-size: 0.8rem;
  font-weight: 800;
  text-align: center;
}

.event-pill--sky {
  background: var(--sky);
}

.event-pill--mint {
  background: var(--mint);
}

.event-pill--lemon {
  background: var(--lemon);
}

.event-pill--peach {
  background: var(--peach);
}

.event-pill--rose {
  background: var(--rose);
}

.event-pill--ink {
  background: rgba(46, 42, 38, 0.12);
}

@media (max-width: 900px) {
  .calendar-grid {
    gap: 8px;
  }

  .calendar-cell {
    min-height: 108px;
  }
}

@media (max-width: 700px) {
  .calendar-panel__head {
    flex-direction: column;
    align-items: flex-start;
  }

  .calendar-weekdays,
  .calendar-grid {
    gap: 6px;
  }

  .calendar-cell {
    min-height: 96px;
    padding: 8px;
  }
}
</style>
