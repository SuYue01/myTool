<script setup lang="ts">
import { Search } from '@element-plus/icons-vue'
import { storeToRefs } from 'pinia'
import { RECRUIT_TYPE_OPTIONS } from '../../constants/recruit'
import { STATUS_OPTIONS } from '../../constants/status'
import { useRecordStore } from '../../stores/record'

const recordStore = useRecordStore()
const { filteredRecords, filters } = storeToRefs(recordStore)

const endedOptions = ['全部', '进行中', '已结束'] as const
const followUpOptions = ['全部', '待跟进'] as const
const sortOptions = [
  { value: 'updatedAt', label: '最近更新' },
  { value: 'applyDate', label: '投递日期' },
  { value: 'deadlineDate', label: '截止日期' },
  { value: 'nextFollowUpDate', label: '跟进日期' },
] as const
</script>

<template>
  <section class="section-panel filters-bar">
    <div class="filters-bar__head">
      <div>
        <p class="eyebrow">共享筛选器</p>
        <h3>记录、时间轴和日历共用同一套筛选状态</h3>
      </div>
      <div class="filters-bar__meta">
        <span>{{ filteredRecords.length }} 条结果</span>
        <slot name="actions" />
      </div>
    </div>

    <div class="filters-grid">
      <el-input
        v-model="filters.keyword"
        clearable
        placeholder="搜索公司 / 岗位 / 内推人 / 备注"
        :prefix-icon="Search"
      />

      <el-select v-model="filters.recruitType" placeholder="招聘类型">
        <el-option label="全部招聘类型" value="全部" />
        <el-option
          v-for="item in RECRUIT_TYPE_OPTIONS"
          :key="item"
          :label="item"
          :value="item"
        />
      </el-select>

      <el-select v-model="filters.status" placeholder="状态">
        <el-option label="全部状态" value="全部" />
        <el-option v-for="item in STATUS_OPTIONS" :key="item" :label="item" :value="item" />
      </el-select>

      <el-select v-model="filters.ended" placeholder="流程阶段">
        <el-option v-for="item in endedOptions" :key="item" :label="item" :value="item" />
      </el-select>

      <el-select v-model="filters.followUp" placeholder="待跟进筛选">
        <el-option v-for="item in followUpOptions" :key="item" :label="item" :value="item" />
      </el-select>

      <el-select v-model="filters.sortBy" placeholder="排序字段">
        <el-option
          v-for="item in sortOptions"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>

      <el-radio-group v-model="filters.sortOrder" class="filters-bar__order">
        <el-radio-button label="desc">倒序</el-radio-button>
        <el-radio-button label="asc">正序</el-radio-button>
      </el-radio-group>

      <el-button @click="recordStore.resetFilters()">重置筛选</el-button>
    </div>
  </section>
</template>

<style scoped>
.filters-bar {
  display: grid;
  gap: 16px;
}

.filters-bar__head {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
}

.filters-bar__head h3 {
  margin: 4px 0 0;
  font-size: 1.05rem;
}

.filters-bar__meta {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.filters-bar__meta span {
  padding: 6px 12px;
  border: 2px solid var(--ink);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
  font-weight: 700;
}

.filters-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.filters-bar__order {
  width: 100%;
}

.filters-bar__order :deep(.el-radio-button__inner) {
  width: 100%;
}

@media (max-width: 1080px) {
  .filters-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 720px) {
  .filters-bar__head {
    flex-direction: column;
    align-items: flex-start;
  }

  .filters-grid {
    grid-template-columns: 1fr;
  }
}
</style>
