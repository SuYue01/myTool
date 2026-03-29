<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import EmptyState from '../../components/common/EmptyState.vue'
import PageHeader from '../../components/common/PageHeader.vue'
import StatCard from '../../components/common/StatCard.vue'
import ReminderList from '../../components/record/ReminderList.vue'
import StatusTag from '../../components/record/StatusTag.vue'
import { useRecordStore } from '../../stores/record'
import { useUiStore } from '../../stores/ui'
import { formatDate, formatDateTime } from '../../utils/date'

const recordStore = useRecordStore()
const uiStore = useUiStore()

const { recentRecords, reminders, statistics, unreadReminders, upcomingSchedules } =
  storeToRefs(recordStore)

const reminderItems = computed(() =>
  (unreadReminders.value.length ? unreadReminders.value : reminders.value).slice(0, 5),
)
</script>

<template>
  <div class="page-stack">
    <PageHeader
      eyebrow="首页概览"
      title="先看清全局，再决定今天先推进哪一条"
      description="这里聚合了统计卡片、待处理提醒、最近安排和最近更新的记录，适合每天打开先扫一眼。"
    >
      <template #actions>
        <el-button type="primary" @click="uiStore.openCreateForm()">新增记录</el-button>
      </template>
    </PageHeader>

    <section class="stat-grid">
      <StatCard
        v-for="item in statistics"
        :key="item.label"
        :label="item.label"
        :value="item.value"
        :hint="item.hint"
        :tone="item.tone"
      />
    </section>

    <section class="page-grid page-grid--two">
      <section class="section-panel">
        <div class="panel-head">
          <div>
            <p class="eyebrow">提醒盒子</p>
            <h3>今天优先处理这些事</h3>
          </div>
        </div>
        <ReminderList :items="reminderItems" />
      </section>

      <section class="section-panel">
        <div class="panel-head">
          <div>
            <p class="eyebrow">最近安排</p>
            <h3>近两周要发生的节点</h3>
          </div>
        </div>

        <div v-if="upcomingSchedules.length" class="schedule-stack">
          <article
            v-for="item in upcomingSchedules"
            :key="item.id"
            class="schedule-card"
          >
            <div class="schedule-card__copy">
              <div class="schedule-card__meta">
                <span class="schedule-card__label">{{ item.label }}</span>
                <span>{{ item.relativeText }}</span>
              </div>
              <strong>{{ item.companyName }}</strong>
              <p>{{ item.position }}</p>
              <small>{{ formatDate(item.date) }}</small>
            </div>

            <div class="schedule-card__actions">
              <StatusTag :status="item.status" />
              <el-button @click="uiStore.openDetail(item.recordId)">查看</el-button>
            </div>
          </article>
        </div>

        <EmptyState
          v-else
          title="最近没有新的安排"
          description="当前记录里还没有未来两周的测评、面试、截止或跟进事项。"
        />
      </section>
    </section>

    <section class="section-panel">
      <div class="panel-head">
        <div>
          <p class="eyebrow">最近更新</p>
          <h3>最近动过的记录</h3>
        </div>
      </div>

      <div v-if="recentRecords.length" class="recent-grid">
        <article v-for="record in recentRecords" :key="record.id" class="recent-card">
          <div class="recent-card__head">
            <div>
              <strong>{{ record.companyName }}</strong>
              <p>{{ record.position }}</p>
            </div>
            <StatusTag :status="record.status" />
          </div>
          <div class="recent-card__meta">
            <span>投递：{{ formatDate(record.applyDate) }}</span>
            <span>更新：{{ formatDateTime(record.updatedAt) }}</span>
          </div>
          <div class="recent-card__actions">
            <el-button @click="uiStore.openDetail(record.id)">详情</el-button>
            <el-button type="primary" @click="uiStore.openEditForm(record.id)">编辑</el-button>
          </div>
        </article>
      </div>

      <EmptyState
        v-else
        title="还没有投递记录"
        description="先新增一条记录，仪表盘就会自动出现统计、提醒和安排。"
      >
        <template #actions>
          <el-button type="primary" @click="uiStore.openCreateForm()">马上新增</el-button>
        </template>
      </EmptyState>
    </section>
  </div>
</template>

<style scoped>
.panel-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 14px;
}

.panel-head h3 {
  margin: 4px 0 0;
  font-size: 1.25rem;
}

.schedule-stack,
.recent-grid {
  display: grid;
  gap: 14px;
}

.schedule-card,
.recent-card {
  display: grid;
  gap: 12px;
  padding: 16px;
  border: 2px solid var(--ink);
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.75);
}

.schedule-card {
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
}

.schedule-card__copy,
.recent-card__head,
.recent-card__meta {
  display: grid;
  gap: 6px;
}

.schedule-card__copy p,
.schedule-card__copy small,
.recent-card__head p,
.recent-card__meta span {
  margin: 0;
  color: var(--muted);
}

.schedule-card__meta {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  align-items: center;
}

.schedule-card__label {
  display: inline-flex;
  padding: 4px 10px;
  border: 2px dashed var(--ink);
  border-radius: 999px;
  background: var(--mint);
  font-size: 0.82rem;
  font-weight: 800;
}

.schedule-card__actions,
.recent-card__actions,
.recent-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.recent-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

@media (max-width: 900px) {
  .recent-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 620px) {
  .schedule-card,
  .recent-card__head,
  .recent-card__actions {
    grid-template-columns: 1fr;
  }

  .schedule-card,
  .schedule-card__actions,
  .recent-card__head,
  .recent-card__actions {
    justify-items: start;
  }
}
</style>
