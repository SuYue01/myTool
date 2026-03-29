<script setup lang="ts">
withDefaults(
  defineProps<{
    eyebrow?: string
    title: string
    description: string
  }>(),
  {
    eyebrow: '页面',
  },
)
</script>

<template>
  <section class="page-header section-panel">
    <div class="page-header__copy">
      <p class="eyebrow">{{ eyebrow }}</p>
      <h3>{{ title }}</h3>
      <p>{{ description }}</p>
    </div>

    <div class="page-header__actions">
      <slot name="actions" />
    </div>
  </section>
</template>

<style scoped>
.page-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.page-header__copy {
  display: grid;
  gap: 8px;
}

.page-header h3 {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.55rem, 2.4vw, 2.1rem);
  line-height: 1.12;
}

.page-header p:last-child {
  margin: 0;
  color: var(--muted);
  line-height: 1.65;
}

.page-header__actions {
  flex-shrink: 0;
  display: flex;
  gap: 10px;
  align-items: center;
}

@media (max-width: 820px) {
  .page-header {
    flex-direction: column;
  }

  .page-header__actions {
    width: 100%;
    justify-content: flex-start;
  }
}
</style>
