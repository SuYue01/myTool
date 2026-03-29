<script setup lang="ts">
defineProps<{
  title: string
  description: string
}>()
</script>

<template>
  <div class="empty-state">
    <p class="empty-state__title">{{ title }}</p>
    <p class="empty-state__desc">{{ description }}</p>
    <div class="empty-state__actions">
      <slot name="actions" />
    </div>
  </div>
</template>

<style scoped>
.empty-state {
  display: grid;
  gap: 10px;
  padding: 26px 18px;
  text-align: center;
  border: 2px dashed var(--ink);
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.72);
}

.empty-state__title {
  margin: 0;
  font-weight: 800;
}

.empty-state__desc {
  margin: 0;
  color: var(--muted);
  line-height: 1.6;
}

.empty-state__actions {
  display: flex;
  justify-content: center;
}
</style>
