<script setup lang="ts">
import { computed } from 'vue'
import StatusTag from '../record/StatusTag.vue'
import { useUiStore } from '../../stores/ui'
import type { JobRecord } from '../../types/record'
import { formatDate, getRelativeText } from '../../utils/date'
import { buildTimelineFromRecord } from '../../utils/timeline'

const props = defineProps<{
  record: JobRecord
}>()

const uiStore = useUiStore()

const timelineItems = computed(() => buildTimelineFromRecord(props.record))
const followUpText = computed(() => {
  if (!props.record.nextFollowUpDate) {
    return '还没有安排新的跟进日期'
  }

  return `${formatDate(props.record.nextFollowUpDate)} · ${getRelativeText(props.record.nextFollowUpDate)}`
})
</script>

<template>
  <article class="timeline-card">
    <div class="timeline-card__head">
      <div>
        <p class="eyebrow">单条时间轴</p>
        <h4>{{ props.record.companyName }}</h4>
        <p>{{ props.record.position }}</p>
      </div>
      <StatusTag :status="props.record.status" />
    </div>

    <div class="timeline-card__meta">
      <span>投递：{{ formatDate(props.record.applyDate) }}</span>
      <span>跟进：{{ followUpText }}</span>
    </div>

    <ol class="timeline-steps">
      <li v-for="item in timelineItems" :key="item.id" class="timeline-steps__item">
        <span class="timeline-steps__dot" :class="{ 'is-highlight': item.highlight }" />
        <div class="timeline-steps__copy">
          <strong>{{ item.label }}</strong>
          <small>{{ item.helper }}</small>
        </div>
        <span class="timeline-steps__date">{{ formatDate(item.date) }}</span>
      </li>
    </ol>

    <div class="timeline-card__actions">
      <el-button @click="uiStore.openDetail(props.record.id)">查看详情</el-button>
      <el-button type="primary" @click="uiStore.openEditForm(props.record.id)">编辑记录</el-button>
    </div>
  </article>
</template>

<style scoped>
.timeline-card {
  display: grid;
  gap: 14px;
  padding: 18px;
  border: 3px solid var(--ink);
  border-radius: 24px;
  background: rgba(255, 253, 246, 0.86);
  box-shadow: var(--shadow-card);
}

.timeline-card__head {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: flex-start;
}

.timeline-card__head h4 {
  margin: 4px 0;
  font-size: 1.3rem;
}

.timeline-card__head p:last-child {
  margin: 0;
  color: var(--muted);
}

.timeline-card__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.timeline-card__meta span {
  padding: 6px 12px;
  border: 2px dashed var(--ink);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.8);
  color: var(--muted);
}

.timeline-steps {
  display: grid;
  gap: 10px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.timeline-steps__item {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
  padding: 12px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.72);
}

.timeline-steps__dot {
  width: 12px;
  height: 12px;
  border: 2px solid var(--ink);
  border-radius: 999px;
  background: var(--mint);
}

.timeline-steps__dot.is-highlight {
  background: var(--rose);
}

.timeline-steps__copy {
  display: grid;
  gap: 4px;
}

.timeline-steps__copy small {
  color: var(--muted);
}

.timeline-steps__date {
  color: var(--muted);
  white-space: nowrap;
}

.timeline-card__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

@media (max-width: 620px) {
  .timeline-card__head,
  .timeline-steps__item {
    grid-template-columns: 1fr;
  }

  .timeline-steps__item {
    justify-items: start;
  }
}
</style>
