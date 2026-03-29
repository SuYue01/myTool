<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import { RECRUIT_TYPE_OPTIONS } from '../../constants/recruit'
import { STATUS_OPTIONS } from '../../constants/status'
import { useRecordStore } from '../../stores/record'
import { useUiStore } from '../../stores/ui'
import type { JobRecord, RecordFormPayload } from '../../types/record'
import { createEmptyForm } from '../../utils/record'

const recordStore = useRecordStore()
const uiStore = useUiStore()

const formRef = ref<FormInstance>()
const formModel = reactive<RecordFormPayload>(createEmptyForm())

const currentRecord = computed(() => recordStore.getRecordById(uiStore.recordFormId))
const visible = computed({
  get: () => uiStore.recordFormVisible,
  set: (value: boolean) => {
    if (!value) {
      uiStore.closeForm()
    }
  },
})

const dialogTitle = computed(() =>
  uiStore.recordFormMode === 'edit' ? '编辑投递记录' : '新增投递记录',
)
const submitText = computed(() =>
  uiStore.recordFormMode === 'edit' ? '保存修改' : '创建记录',
)

const rules: FormRules<RecordFormPayload> = {
  companyName: [{ required: true, message: '请填写公司名称', trigger: 'blur' }],
  recruitType: [{ required: true, message: '请选择招聘类型', trigger: 'change' }],
  position: [{ required: true, message: '请填写岗位名称', trigger: 'blur' }],
  applyDate: [{ required: true, message: '请选择投递日期', trigger: 'change' }],
  status: [{ required: true, message: '请选择当前状态', trigger: 'change' }],
}

watch(
  () => [uiStore.recordFormVisible, uiStore.recordFormId, uiStore.recordFormMode] as const,
  ([isVisible]) => {
    if (!isVisible) {
      return
    }

    syncForm(currentRecord.value)
    formRef.value?.clearValidate()
  },
  { immediate: true },
)

function syncForm(record: JobRecord | null) {
  Object.assign(formModel, createEmptyForm(), record ? extractPayload(record) : {})
}

function extractPayload(record: JobRecord): RecordFormPayload {
  return {
    companyName: record.companyName,
    recruitType: record.recruitType,
    position: record.position,
    applyDate: record.applyDate,
    assessmentDate: record.assessmentDate,
    writtenTestDate: record.writtenTestDate,
    firstInterviewDate: record.firstInterviewDate,
    secondInterviewDate: record.secondInterviewDate,
    thirdInterviewDate: record.thirdInterviewDate,
    hrInterviewDate: record.hrInterviewDate,
    resultDate: record.resultDate,
    status: record.status,
    referralName: record.referralName,
    applyLink: record.applyLink,
    deadlineDate: record.deadlineDate,
    nextFollowUpDate: record.nextFollowUpDate,
    notes: record.notes,
  }
}

async function handleSubmit() {
  try {
    await formRef.value?.validate()
  } catch {
    return
  }

  const payload = { ...formModel }

  if (uiStore.recordFormMode === 'edit' && currentRecord.value) {
    recordStore.updateRecord(currentRecord.value.id, payload)
    ElMessage.success('投递记录已更新')
  } else {
    recordStore.createRecord(payload)
    ElMessage.success('投递记录已新增')
  }

  uiStore.closeForm()
}
</script>

<template>
  <el-dialog
    v-model="visible"
    :title="dialogTitle"
    width="min(960px, 92vw)"
    destroy-on-close
  >
    <el-form ref="formRef" :model="formModel" :rules="rules" label-position="top">
      <div class="form-grid">
        <el-form-item label="公司名称" prop="companyName">
          <el-input v-model="formModel.companyName" placeholder="例如：字节跳动" />
        </el-form-item>

        <el-form-item label="招聘类型" prop="recruitType">
          <el-select v-model="formModel.recruitType">
            <el-option
              v-for="item in RECRUIT_TYPE_OPTIONS"
              :key="item"
              :label="item"
              :value="item"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="投递岗位" prop="position">
          <el-input v-model="formModel.position" placeholder="例如：前端开发实习生" />
        </el-form-item>

        <el-form-item label="当前状态" prop="status">
          <el-select v-model="formModel.status">
            <el-option v-for="item in STATUS_OPTIONS" :key="item" :label="item" :value="item" />
          </el-select>
        </el-form-item>

        <el-form-item label="投递日期" prop="applyDate">
          <el-date-picker
            v-model="formModel.applyDate"
            type="date"
            value-format="YYYY-MM-DD"
            placeholder="选择日期"
          />
        </el-form-item>

        <el-form-item label="测评日期">
          <el-date-picker
            v-model="formModel.assessmentDate"
            type="date"
            value-format="YYYY-MM-DD"
            placeholder="选择日期"
          />
        </el-form-item>

        <el-form-item label="笔试日期">
          <el-date-picker
            v-model="formModel.writtenTestDate"
            type="date"
            value-format="YYYY-MM-DD"
            placeholder="选择日期"
          />
        </el-form-item>

        <el-form-item label="一面日期">
          <el-date-picker
            v-model="formModel.firstInterviewDate"
            type="date"
            value-format="YYYY-MM-DD"
            placeholder="选择日期"
          />
        </el-form-item>

        <el-form-item label="二面日期">
          <el-date-picker
            v-model="formModel.secondInterviewDate"
            type="date"
            value-format="YYYY-MM-DD"
            placeholder="选择日期"
          />
        </el-form-item>

        <el-form-item label="三面日期">
          <el-date-picker
            v-model="formModel.thirdInterviewDate"
            type="date"
            value-format="YYYY-MM-DD"
            placeholder="选择日期"
          />
        </el-form-item>

        <el-form-item label="HR 面日期">
          <el-date-picker
            v-model="formModel.hrInterviewDate"
            type="date"
            value-format="YYYY-MM-DD"
            placeholder="选择日期"
          />
        </el-form-item>

        <el-form-item label="结果反馈日期">
          <el-date-picker
            v-model="formModel.resultDate"
            type="date"
            value-format="YYYY-MM-DD"
            placeholder="选择日期"
          />
        </el-form-item>

        <el-form-item label="截止日期">
          <el-date-picker
            v-model="formModel.deadlineDate"
            type="date"
            value-format="YYYY-MM-DD"
            placeholder="选择日期"
          />
        </el-form-item>

        <el-form-item label="下次跟进日期">
          <el-date-picker
            v-model="formModel.nextFollowUpDate"
            type="date"
            value-format="YYYY-MM-DD"
            placeholder="选择日期"
          />
        </el-form-item>

        <el-form-item label="内推人 / 投递渠道">
          <el-input v-model="formModel.referralName" placeholder="例如：校友内推 / 官网 / BOSS" />
        </el-form-item>

        <el-form-item label="投递链接">
          <el-input v-model="formModel.applyLink" placeholder="https://..." />
        </el-form-item>

        <el-form-item class="form-grid__full" label="备注">
          <el-input
            v-model="formModel.notes"
            type="textarea"
            resize="none"
            placeholder="记录面试反馈、JD 要点、跟进计划等"
          />
        </el-form-item>
      </div>
    </el-form>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="uiStore.closeForm()">取消</el-button>
        <el-button type="primary" @click="handleSubmit()">{{ submitText }}</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style scoped>
.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 16px;
}

.form-grid__full {
  grid-column: 1 / -1;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

@media (max-width: 760px) {
  .form-grid {
    grid-template-columns: 1fr;
  }

  .form-grid__full {
    grid-column: auto;
  }
}
</style>
