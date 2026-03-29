<script setup lang="ts">
import { storeToRefs } from 'pinia'
import PageHeader from '../../components/common/PageHeader.vue'
import RecordFiltersBar from '../../components/record/RecordFiltersBar.vue'
import TimelineList from '../../components/timeline/TimelineList.vue'
import { useRecordStore } from '../../stores/record'
import { useUiStore } from '../../stores/ui'

const recordStore = useRecordStore()
const uiStore = useUiStore()

const { filteredRecords } = storeToRefs(recordStore)
</script>

<template>
  <div class="page-stack">
    <PageHeader
      eyebrow="时间轴页"
      title="按推进过程看每一条记录走到了哪里"
      description="时间轴会把投递、测评、笔试、面试和跟进节点串起来，适合快速回顾上下文。"
    >
      <template #actions>
        <el-button @click="uiStore.openCreateForm()">补一条记录</el-button>
      </template>
    </PageHeader>

    <RecordFiltersBar />

    <section class="section-panel timeline-note">
      <p class="eyebrow">当前视图</p>
      <h3>正在展示 {{ filteredRecords.length }} 条符合筛选条件的记录</h3>
      <p>打开详情抽屉可以看更完整的字段，卡片上的“编辑记录”会直接回到表单。</p>
    </section>

    <TimelineList :records="filteredRecords" />
  </div>
</template>

<style scoped>
.timeline-note {
  display: grid;
  gap: 8px;
}

.timeline-note h3,
.timeline-note p:last-child {
  margin: 0;
}

.timeline-note p:last-child {
  color: var(--muted);
  line-height: 1.6;
}
</style>
