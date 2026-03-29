<script setup lang="ts">
import { computed } from 'vue'
import EmptyState from '../common/EmptyState.vue'
import type { CalendarEvent } from '../../types/record'
import { formatDate, getRelativeText } from '../../utils/date'

const props = defineProps<{
  date: string
  events: CalendarEvent[]
}>()

const emit = defineEmits<{
  (event: 'open-record', value: string): void
}>()

const title = computed(() => formatDate(props.date, '请选择日期'))
</script>

<template>
  <section class="section-panel event-list">
    <div class="event-list__head">
      <div>
        <p class="eyebrow">当日安排</p>
        <h3>{{ title }}</h3>
      </div>
      <span v-if="props.date" class="event-list__meta">{{ getRelativeText(props.date) }}</span>
    </div>

    <div v-if="props.events.length" class="event-list__stack">
      <article v-for="event in props.events" :key="event.id" class="event-item">
        <div class="event-item__copy">
          <span class="event-item__type">{{ event.type }}</span>
          <strong>{{ event.title }}</strong>
          <p>{{ formatDate(event.date) }}</p>
        </div>

        <el-button @click="emit('open-record', event.recordId)">查看记录</el-button>
      </article>
    </div>

    <EmptyState
      v-else
      title="当天没有安排"
      description="可以继续翻月份看看，也可以切换筛选条件查看其他公司的事件。"
    />
  </section>
</template>

<style scoped>
.event-list {
  display: grid;
  gap: 16px;
}

.event-list__head {
  display: flex;
  justify-content: space-between;
  gap: 14px;
  align-items: flex-start;
}

.event-list__head h3 {
  margin: 4px 0 0;
  font-size: 1.45rem;
}

.event-list__meta {
  padding: 6px 12px;
  border: 2px solid var(--ink);
  border-radius: 999px;
  background: var(--sky);
  font-weight: 700;
}

.event-list__stack {
  display: grid;
  gap: 12px;
}

.event-item {
  display: grid;
  gap: 12px;
  padding: 14px;
  border: 2px dashed var(--ink);
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.72);
}

.event-item__copy {
  display: grid;
  gap: 6px;
}

.event-item__copy p {
  margin: 0;
  color: var(--muted);
}

.event-item__type {
  display: inline-flex;
  width: fit-content;
  padding: 4px 10px;
  border: 2px solid var(--ink);
  border-radius: 999px;
  background: var(--peach);
  font-size: 0.82rem;
  font-weight: 800;
}

@media (max-width: 620px) {
  .event-list__head {
    flex-direction: column;
  }
}
</style>
