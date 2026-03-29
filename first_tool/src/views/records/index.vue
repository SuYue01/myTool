<script setup lang="ts">
import { storeToRefs } from 'pinia'
import PageHeader from '../../components/common/PageHeader.vue'
import RecordFiltersBar from '../../components/record/RecordFiltersBar.vue'
import RecordTable from '../../components/record/RecordTable.vue'
import { useRecordStore } from '../../stores/record'
import { useUiStore } from '../../stores/ui'

const recordStore = useRecordStore()
const uiStore = useUiStore()

const { filteredRecords } = storeToRefs(recordStore)
</script>

<template>
  <div class="page-stack">
    <PageHeader
      eyebrow="投递记录页"
      title="把所有岗位放在一张表里统一管理"
      description="新增、编辑、复制、删除和快速状态变更都集中在这里完成，刷新后也会自动保留。"
    >
      <template #actions>
        <el-button type="primary" @click="uiStore.openCreateForm()">新增记录</el-button>
      </template>
    </PageHeader>

    <RecordFiltersBar />

    <RecordTable :records="filteredRecords" />
  </div>
</template>
