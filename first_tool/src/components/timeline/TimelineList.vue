<script setup lang="ts">
import EmptyState from '../common/EmptyState.vue'
import TimelineItemCard from './TimelineItemCard.vue'
import type { JobRecord } from '../../types/record'

const props = defineProps<{
  records: JobRecord[]
}>()
</script>

<template>
  <section v-if="props.records.length" class="timeline-grid">
    <TimelineItemCard v-for="record in props.records" :key="record.id" :record="record" />
  </section>

  <EmptyState
    v-else
    title="时间轴页暂时是空的"
    description="换个筛选条件，或者先去记录页补充新的投递数据。"
  />
</template>

<style scoped>
.timeline-grid {
  display: grid;
  gap: 18px;
}
</style>
