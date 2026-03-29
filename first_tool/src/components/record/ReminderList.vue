<script setup lang="ts">
import { computed } from 'vue'
import EmptyState from '../common/EmptyState.vue'
import { useRecordStore } from '../../stores/record'
import { useUiStore } from '../../stores/ui'
import type { ReminderItem } from '../../types/record'
import { formatDate, getRelativeText } from '../../utils/date'

const props = defineProps<{
  items: ReminderItem[]
}>()

const recordStore = useRecordStore()
const uiStore = useUiStore()

const hasUnread = computed(() => props.items.some((item) => !item.isRead))

function handleOpen(item: ReminderItem) {
  recordStore.markReminderRead(item.id)
  uiStore.openDetail(item.recordId)
}

function handleRead(item: ReminderItem) {
  recordStore.markReminderRead(item.id)
}
</script>

<template>
  <div class="reminder-list">
    <div v-if="props.items.length" class="reminder-list__head">
      <p class="eyebrow">待处理提醒</p>
      <el-button v-if="hasUnread" link @click="recordStore.markAllRemindersRead()">
        全部标记已读
      </el-button>
    </div>

    <div v-if="props.items.length" class="reminder-stack">
      <article
        v-for="item in props.items"
        :key="item.id"
        class="reminder-card"
        :class="`reminder-card--${item.level}`"
      >
        <div class="reminder-card__copy">
          <div class="reminder-card__meta">
            <strong>{{ item.title }}</strong>
            <span>{{ formatDate(item.date) }} · {{ getRelativeText(item.date) }}</span>
          </div>
          <p>{{ item.message }}</p>
        </div>

        <div class="reminder-card__actions">
          <el-button size="small" @click="handleOpen(item)">查看记录</el-button>
          <el-button v-if="!item.isRead" size="small" link @click="handleRead(item)">
            标为已读
          </el-button>
        </div>
      </article>
    </div>

    <EmptyState
      v-else
      title="今天的提醒箱是空的"
      description="暂时没有明天面试、临近截止或已到跟进时间的事项。"
    />
  </div>
</template>

<style scoped>
.reminder-list {
  display: grid;
  gap: 12px;
}

.reminder-list__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.reminder-stack {
  display: grid;
  gap: 12px;
}

.reminder-card {
  display: grid;
  gap: 12px;
  padding: 16px;
  border: 2px solid var(--ink);
  border-radius: 20px;
}

.reminder-card--high {
  background: var(--rose);
}

.reminder-card--medium {
  background: var(--lemon);
}

.reminder-card--low {
  background: rgba(255, 255, 255, 0.72);
}

.reminder-card__copy {
  display: grid;
  gap: 8px;
}

.reminder-card__meta {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  align-items: center;
}

.reminder-card__meta span,
.reminder-card p {
  color: var(--muted);
}

.reminder-card p {
  margin: 0;
  line-height: 1.6;
}

.reminder-card__actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

@media (max-width: 620px) {
  .reminder-card__meta {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
