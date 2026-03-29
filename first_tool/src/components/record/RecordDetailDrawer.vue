<script setup lang="ts">
import { computed } from 'vue'
import { ElMessage } from 'element-plus'
import EmptyState from '../common/EmptyState.vue'
import StatusTag from './StatusTag.vue'
import { useRecordStore } from '../../stores/record'
import { useUiStore } from '../../stores/ui'
import { formatDate, formatDateTime } from '../../utils/date'
import { buildTimelineFromRecord } from '../../utils/timeline'

const recordStore = useRecordStore()
const uiStore = useUiStore()

const visible = computed({
  get: () => uiStore.detailVisible,
  set: (value: boolean) => {
    if (!value) {
      uiStore.closeDetail()
    }
  },
})

const record = computed(() => recordStore.getRecordById(uiStore.detailRecordId))
const timelineItems = computed(() =>
  record.value ? buildTimelineFromRecord(record.value) : [],
)

const basicItems = computed(() => {
  if (!record.value) {
    return []
  }

  return [
    { label: '招聘类型', value: record.value.recruitType },
    { label: '投递岗位', value: record.value.position },
    { label: '内推人 / 渠道', value: record.value.referralName || '未填写' },
    { label: '投递日期', value: formatDate(record.value.applyDate) },
    { label: '最近更新', value: formatDateTime(record.value.updatedAt) },
    { label: '状态说明', value: record.value.status },
  ]
})

const scheduleItems = computed(() => {
  if (!record.value) {
    return []
  }

  return [
    { label: '测评', value: formatDate(record.value.assessmentDate) },
    { label: '笔试', value: formatDate(record.value.writtenTestDate) },
    { label: '一面', value: formatDate(record.value.firstInterviewDate) },
    { label: '二面', value: formatDate(record.value.secondInterviewDate) },
    { label: '三面', value: formatDate(record.value.thirdInterviewDate) },
    { label: 'HR 面', value: formatDate(record.value.hrInterviewDate) },
    { label: '结果反馈', value: formatDate(record.value.resultDate) },
    { label: '截止日期', value: formatDate(record.value.deadlineDate) },
    { label: '下次跟进', value: formatDate(record.value.nextFollowUpDate) },
  ]
})

function handleDuplicate() {
  if (!record.value) {
    return
  }

  recordStore.duplicateRecord(record.value.id)
  ElMessage.success('已复制一条新的投递记录')
}

function handleEdit() {
  if (!record.value) {
    return
  }

  uiStore.closeDetail()
  uiStore.openEditForm(record.value.id)
}
</script>

<template>
  <el-drawer v-model="visible" size="560px" title="投递详情">
    <template v-if="record">
      <div class="detail-stack">
        <section class="detail-hero">
          <div>
            <p class="eyebrow">详情卡片</p>
            <h3>{{ record.companyName }}</h3>
            <p>{{ record.position }}</p>
          </div>
          <StatusTag :status="record.status" />
        </section>

        <section class="detail-panel">
          <div class="detail-panel__head">
            <h4>基础信息</h4>
            <div class="detail-actions">
              <el-button @click="handleDuplicate()">复制</el-button>
              <el-button type="primary" @click="handleEdit()">编辑</el-button>
            </div>
          </div>
          <dl class="detail-grid">
            <div v-for="item in basicItems" :key="item.label" class="detail-grid__item">
              <dt>{{ item.label }}</dt>
              <dd>{{ item.value }}</dd>
            </div>
          </dl>
          <a
            v-if="record.applyLink"
            :href="record.applyLink"
            class="detail-link"
            target="_blank"
            rel="noreferrer"
          >
            打开投递链接
          </a>
        </section>

        <section class="detail-panel">
          <h4>流程节点</h4>
          <dl class="detail-grid">
            <div v-for="item in scheduleItems" :key="item.label" class="detail-grid__item">
              <dt>{{ item.label }}</dt>
              <dd>{{ item.value }}</dd>
            </div>
          </dl>
        </section>

        <section class="detail-panel">
          <h4>时间轴</h4>
          <ul class="timeline-list">
            <li v-for="item in timelineItems" :key="item.id" class="timeline-list__item">
              <span class="timeline-list__dot" :class="{ 'is-highlight': item.highlight }" />
              <div>
                <strong>{{ item.label }}</strong>
                <p>{{ item.helper }}</p>
              </div>
              <span>{{ formatDate(item.date) }}</span>
            </li>
          </ul>
        </section>

        <section class="detail-panel">
          <h4>备注</h4>
          <p class="detail-notes">{{ record.notes || '暂时还没有填写备注。' }}</p>
        </section>
      </div>
    </template>

    <template v-else>
      <EmptyState title="未找到记录" description="这条记录可能已被删除，或者还没有选中任何内容。" />
    </template>
  </el-drawer>
</template>

<style scoped>
.detail-stack {
  display: grid;
  gap: 16px;
}

.detail-hero,
.detail-panel {
  display: grid;
  gap: 14px;
  padding: 18px;
  border: 2px solid var(--ink);
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.72);
}

.detail-hero {
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: start;
  background: var(--sky);
}

.detail-hero h3 {
  margin: 4px 0;
  font-family: var(--font-display);
  font-size: 1.9rem;
}

.detail-hero p:last-child {
  margin: 0;
  color: var(--muted);
}

.detail-panel__head {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: center;
}

.detail-panel h4 {
  margin: 0;
  font-size: 1.05rem;
}

.detail-actions {
  display: flex;
  gap: 10px;
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin: 0;
}

.detail-grid__item {
  padding: 12px;
  border: 2px dashed rgba(46, 42, 38, 0.52);
  border-radius: 16px;
}

.detail-grid dt {
  font-size: 0.84rem;
  color: var(--muted);
  margin-bottom: 6px;
}

.detail-grid dd {
  margin: 0;
  font-weight: 700;
}

.detail-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: fit-content;
  padding: 8px 14px;
  border: 2px solid var(--ink);
  border-radius: 999px;
  background: var(--lemon);
  font-weight: 700;
}

.timeline-list {
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.timeline-list__item {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
  padding: 12px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.6);
}

.timeline-list__item p {
  margin: 4px 0 0;
  color: var(--muted);
  line-height: 1.5;
}

.timeline-list__dot {
  width: 12px;
  height: 12px;
  border: 2px solid var(--ink);
  border-radius: 999px;
  background: var(--mint);
}

.timeline-list__dot.is-highlight {
  background: var(--rose);
}

.detail-notes {
  margin: 0;
  line-height: 1.7;
  color: var(--muted);
}

@media (max-width: 620px) {
  .detail-hero,
  .detail-panel__head {
    grid-template-columns: 1fr;
  }

  .detail-grid {
    grid-template-columns: 1fr;
  }

  .timeline-list__item {
    grid-template-columns: auto minmax(0, 1fr);
  }

  .timeline-list__item span:last-child {
    grid-column: 2;
  }
}
</style>
