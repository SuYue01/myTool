<script setup lang="ts">
import { computed } from 'vue'
import { STATUS_META } from '../../constants/status'
import type { JobStatus } from '../../types/record'

const props = defineProps<{
  status: JobStatus
}>()

const meta = computed(() => STATUS_META[props.status])
</script>

<template>
  <span class="status-tag" :class="`status-tag--${meta.tone}`">
    {{ meta.label }}
  </span>
</template>

<style scoped>
.status-tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px 12px;
  border: 2px solid var(--ink);
  border-radius: 999px;
  font-size: 0.88rem;
  font-weight: 800;
  white-space: nowrap;
}

.status-tag--sky {
  background: var(--sky);
}

.status-tag--mint {
  background: var(--mint);
}

.status-tag--lemon {
  background: var(--lemon);
}

.status-tag--peach {
  background: var(--peach);
}

.status-tag--rose {
  background: var(--rose);
}

.status-tag--ink {
  background: rgba(46, 42, 38, 0.1);
}
</style>
