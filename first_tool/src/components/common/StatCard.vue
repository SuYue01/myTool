<script setup lang="ts">
defineProps<{
  label: string
  value: number
  hint: string
  tone: 'sky' | 'mint' | 'lemon' | 'peach' | 'rose'
}>()
</script>

<template>
  <article class="stat-card" :class="`stat-card--${tone}`">
    <p class="stat-card__label">{{ label }}</p>
    <strong class="stat-card__value">{{ value }}</strong>
    <p class="stat-card__hint">{{ hint }}</p>
  </article>
</template>

<style scoped>
.stat-card {
  display: grid;
  gap: 10px;
  min-height: 150px;
  padding: 18px;
  border: 3px solid var(--ink);
  border-radius: 24px;
  box-shadow: var(--shadow-card);
}

.stat-card__label {
  margin: 0;
  color: var(--muted);
  font-weight: 700;
}

.stat-card__value {
  font-family: var(--font-display);
  font-size: 2.5rem;
  line-height: 1;
}

.stat-card__hint {
  margin: auto 0 0;
  line-height: 1.55;
  color: var(--muted);
}

.stat-card--sky {
  background: var(--sky);
}

.stat-card--mint {
  background: var(--mint);
}

.stat-card--lemon {
  background: var(--lemon);
}

.stat-card--peach {
  background: var(--peach);
}

.stat-card--rose {
  background: var(--rose);
}
</style>
