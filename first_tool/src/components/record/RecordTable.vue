<script setup lang="ts">
import { ElMessageBox } from 'element-plus'
import EmptyState from '../common/EmptyState.vue'
import StatusTag from './StatusTag.vue'
import { STATUS_OPTIONS } from '../../constants/status'
import { useRecordStore } from '../../stores/record'
import { useUiStore } from '../../stores/ui'
import type { JobRecord, JobStatus } from '../../types/record'
import { daysDiff, formatDate, formatDateTime } from '../../utils/date'

const props = defineProps<{
  records: JobRecord[]
}>()

const recordStore = useRecordStore()
const uiStore = useUiStore()

function getFocus(record: JobRecord) {
  const nodes = [
    { label: '一面', date: record.firstInterviewDate },
    { label: '二面', date: record.secondInterviewDate },
    { label: '三面', date: record.thirdInterviewDate },
    { label: 'HR面', date: record.hrInterviewDate },
    { label: '截止', date: record.deadlineDate },
    { label: '跟进', date: record.nextFollowUpDate },
  ].filter((item) => item.date)

  const upcoming =
    nodes
      .sort((left, right) => left.date.localeCompare(right.date))
      .find((item) => daysDiff(item.date) >= 0) ?? nodes[nodes.length - 1]

  return upcoming ? `${upcoming.label} · ${formatDate(upcoming.date)}` : '暂无安排'
}

async function handleDelete(id: string) {
  try {
    await ElMessageBox.confirm('删除后不会自动恢复，确定删除这条投递记录吗？', '确认删除', {
      confirmButtonText: '删除',
      cancelButtonText: '取消',
      type: 'warning',
    })
    recordStore.deleteRecord(id)
  } catch {
    return
  }
}

function handleStatusChange(id: string, status: JobStatus | string) {
  recordStore.updateRecordStatus(id, status as JobStatus)
}
</script>

<template>
  <section class="section-panel">
    <el-table :data="props.records" row-key="id" class="record-table" empty-text="">
      <el-table-column label="公司 / 岗位" min-width="240">
        <template #default="{ row }">
          <div class="company-cell">
            <button class="inline-link" @click="uiStore.openDetail(row.id)">
              {{ row.companyName }}
            </button>
            <p>{{ row.position }}</p>
            <small>{{ row.referralName || '暂无渠道备注' }}</small>
          </div>
        </template>
      </el-table-column>

      <el-table-column label="招聘类型" width="108">
        <template #default="{ row }">
          <span class="plain-chip">{{ row.recruitType }}</span>
        </template>
      </el-table-column>

      <el-table-column label="状态" min-width="170">
        <template #default="{ row }">
          <div class="status-cell">
            <StatusTag :status="row.status" />
            <el-select
              :model-value="row.status"
              size="small"
              @change="handleStatusChange(row.id, $event)"
            >
              <el-option v-for="item in STATUS_OPTIONS" :key="item" :label="item" :value="item" />
            </el-select>
          </div>
        </template>
      </el-table-column>

      <el-table-column label="关键日期" min-width="180">
        <template #default="{ row }">
          <div class="date-stack">
            <span>投递：{{ formatDate(row.applyDate) }}</span>
            <span>截止：{{ formatDate(row.deadlineDate) }}</span>
            <span>跟进：{{ formatDate(row.nextFollowUpDate) }}</span>
          </div>
        </template>
      </el-table-column>

      <el-table-column label="最近节点" min-width="140">
        <template #default="{ row }">
          <span class="focus-text">{{ getFocus(row) }}</span>
        </template>
      </el-table-column>

      <el-table-column label="更新时间" min-width="140">
        <template #default="{ row }">
          {{ formatDateTime(row.updatedAt) }}
        </template>
      </el-table-column>

      <el-table-column label="操作" width="240" fixed="right">
        <template #default="{ row }">
          <div class="action-row">
            <el-button link @click="uiStore.openDetail(row.id)">详情</el-button>
            <el-button link @click="uiStore.openEditForm(row.id)">编辑</el-button>
            <el-button link @click="recordStore.duplicateRecord(row.id)">复制</el-button>
            <el-button link type="danger" @click="handleDelete(row.id)">删除</el-button>
          </div>
        </template>
      </el-table-column>

      <template #empty>
        <EmptyState
          title="当前筛选条件下还没有记录"
          description="可以先新增一条投递，或者重置筛选后再看看。"
        />
      </template>
    </el-table>
  </section>
</template>

<style scoped>
.company-cell {
  display: grid;
  gap: 4px;
}

.company-cell p,
.company-cell small {
  margin: 0;
}

.company-cell p {
  color: var(--muted);
}

.company-cell small {
  color: var(--muted-light);
}

.inline-link {
  width: fit-content;
  padding: 0;
  border: none;
  background: none;
  font-size: 1rem;
  font-weight: 800;
  text-align: left;
  cursor: pointer;
}

.plain-chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px 10px;
  border: 2px dashed var(--ink);
  border-radius: 999px;
  font-size: 0.88rem;
}

.status-cell,
.date-stack {
  display: grid;
  gap: 8px;
}

.date-stack span,
.focus-text {
  line-height: 1.55;
  color: var(--muted);
}

.action-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

:deep(.record-table .el-table__cell) {
  vertical-align: top;
}
</style>
