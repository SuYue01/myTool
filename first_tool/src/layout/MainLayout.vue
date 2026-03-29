<script setup lang="ts">
import dayjs from 'dayjs'
import { computed } from 'vue'
import { Bell, Plus } from '@element-plus/icons-vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import RecordDetailDrawer from '../components/record/RecordDetailDrawer.vue'
import RecordFormDialog from '../components/record/RecordFormDialog.vue'
import { useRecordStore } from '../stores/record'
import { useUiStore } from '../stores/ui'

const route = useRoute()
const recordStore = useRecordStore()
const uiStore = useUiStore()

const navItems = [
  {
    label: '首页概览',
    to: '/dashboard',
    desc: '统计、提醒和最近安排',
  },
  {
    label: '投递记录',
    to: '/records',
    desc: '表格管理、搜索和状态变更',
  },
  {
    label: '时间轴',
    to: '/timeline',
    desc: '按流程串起每条记录的推进轨迹',
  },
  {
    label: '日历视图',
    to: '/calendar',
    desc: '把笔试、面试和截止时间放到月历上',
  },
]

const activeNav = computed(
  () => navItems.find((item) => route.path.startsWith(item.to)) ?? navItems[0],
)

const todayLabel = computed(() => dayjs().format('YYYY 年 M 月 D 日'))
const recordCount = computed(() => recordStore.records.length)
const reminderCount = computed(() => recordStore.unreadReminders.length)
</script>

<template>
  <div class="workspace-shell">
    <aside class="sketch-sidebar">
      <div class="brand-panel">
        <p class="eyebrow">轻手绘线框原型风</p>
        <h1>Offer Sketchbook</h1>
        <p class="brand-panel__desc">
          把实习 / 校招投递进度从聊天记录和备忘录里搬出来，统一放进一张能看清优先级的纸面。
        </p>
      </div>

      <nav class="nav-stack">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="nav-card"
          :class="{ 'is-active': route.path.startsWith(item.to) }"
        >
          <span class="nav-card__title">{{ item.label }}</span>
          <span class="nav-card__desc">{{ item.desc }}</span>
        </RouterLink>
      </nav>

      <el-button class="sidebar-button" type="primary" @click="uiStore.openCreateForm()">
        <el-icon><Plus /></el-icon>
        快速新增记录
      </el-button>

      <div class="sidebar-note">
        <div class="sidebar-note__head">
          <span>提醒角标</span>
          <el-icon><Bell /></el-icon>
        </div>
        <strong>{{ reminderCount }}</strong>
        <p>优先处理明天面试、本周截止和已到跟进时间的岗位。</p>
      </div>
    </aside>

    <section class="workspace-main">
      <header class="topbar-panel">
        <div>
          <p class="eyebrow">本地自动保存</p>
          <h2>{{ activeNav.label }}</h2>
          <p class="topbar-panel__desc">{{ activeNav.desc }}</p>
        </div>

        <div class="topbar-meta">
          <div class="meta-note">
            <span>已记录</span>
            <strong>{{ recordCount }}</strong>
          </div>
          <div class="meta-note">
            <span>未处理提醒</span>
            <strong>{{ reminderCount }}</strong>
          </div>
          <div class="meta-note meta-note--wide">
            <span>今天</span>
            <strong>{{ todayLabel }}</strong>
          </div>
        </div>
      </header>

      <main class="workspace-router">
        <RouterView />
      </main>
    </section>

    <RecordFormDialog />
    <RecordDetailDrawer />
  </div>
</template>

<style scoped>
.workspace-shell {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 300px minmax(0, 1fr);
  gap: 22px;
  padding: 22px;
}

.sketch-sidebar {
  position: sticky;
  top: 22px;
  align-self: start;
  display: grid;
  gap: 18px;
  padding: 20px;
  border: 3px solid var(--ink);
  border-radius: 28px;
  background:
    linear-gradient(180deg, rgba(255, 252, 242, 0.95), rgba(246, 238, 214, 0.96));
  box-shadow: var(--shadow-card);
}

.brand-panel {
  display: grid;
  gap: 10px;
}

.brand-panel h1 {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(2rem, 3vw, 2.7rem);
  line-height: 1;
}

.brand-panel__desc {
  margin: 0;
  color: var(--muted);
  line-height: 1.6;
}

.nav-stack {
  display: grid;
  gap: 12px;
}

.nav-card {
  display: grid;
  gap: 4px;
  padding: 14px 16px;
  border: 2px dashed var(--ink);
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.72);
  transition:
    transform 0.18s ease,
    background 0.18s ease;
}

.nav-card:hover,
.nav-card.is-active {
  transform: translate(-3px, -3px);
  background: var(--sky);
}

.nav-card__title {
  font-weight: 800;
}

.nav-card__desc {
  font-size: 0.93rem;
  color: var(--muted);
  line-height: 1.5;
}

.sidebar-button {
  width: 100%;
}

.sidebar-note {
  display: grid;
  gap: 8px;
  padding: 16px;
  border: 2px dashed var(--ink);
  border-radius: 20px;
  background: var(--mint);
}

.sidebar-note strong {
  font-size: 2rem;
  font-family: var(--font-display);
}

.sidebar-note p {
  margin: 0;
  color: var(--muted);
  line-height: 1.55;
}

.sidebar-note__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: 700;
}

.workspace-main {
  min-width: 0;
  display: grid;
  gap: 18px;
}

.topbar-panel {
  display: flex;
  justify-content: space-between;
  gap: 18px;
  align-items: center;
  padding: 18px 22px;
  border: 3px solid var(--ink);
  border-radius: 28px;
  background: rgba(255, 252, 244, 0.84);
  box-shadow: var(--shadow-card);
}

.topbar-panel h2 {
  margin: 4px 0 0;
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 2.5vw, 2.2rem);
}

.topbar-panel__desc {
  margin: 6px 0 0;
  color: var(--muted);
}

.topbar-meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 12px;
}

.meta-note {
  min-width: 112px;
  padding: 12px 14px;
  border: 2px solid var(--ink);
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.72);
  display: grid;
  gap: 2px;
}

.meta-note span {
  font-size: 0.82rem;
  color: var(--muted);
}

.meta-note strong {
  font-size: 1.2rem;
  font-family: var(--font-display);
}

.meta-note--wide {
  min-width: 170px;
  background: var(--lemon);
}

.workspace-router {
  min-width: 0;
}

@media (max-width: 1080px) {
  .workspace-shell {
    grid-template-columns: 1fr;
  }

  .sketch-sidebar {
    position: static;
  }

  .topbar-panel {
    flex-direction: column;
    align-items: flex-start;
  }

  .topbar-meta {
    justify-content: flex-start;
  }
}
</style>
