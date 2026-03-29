import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useUiStore = defineStore('ui', () => {
  const recordFormVisible = ref(false)
  const recordFormMode = ref<'create' | 'edit'>('create')
  const recordFormId = ref<string | null>(null)
  const detailVisible = ref(false)
  const detailRecordId = ref<string | null>(null)

  function openCreateForm() {
    recordFormMode.value = 'create'
    recordFormId.value = null
    recordFormVisible.value = true
  }

  function openEditForm(id: string) {
    recordFormMode.value = 'edit'
    recordFormId.value = id
    recordFormVisible.value = true
  }

  function closeForm() {
    recordFormVisible.value = false
  }

  function openDetail(id: string) {
    detailRecordId.value = id
    detailVisible.value = true
  }

  function closeDetail() {
    detailVisible.value = false
  }

  return {
    closeDetail,
    closeForm,
    detailRecordId,
    detailVisible,
    openCreateForm,
    openDetail,
    openEditForm,
    recordFormId,
    recordFormMode,
    recordFormVisible,
  }
})
