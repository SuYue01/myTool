<script setup lang="ts">
import PageHeader from '../../components/common/PageHeader.vue'
</script>

<template>
  <div class="page-stack">
    <PageHeader
      eyebrow="404"
      title="这张纸页翻错了"
      description="当前路径没有对应页面，回到首页概览就能继续使用投递进度记录工具。"
    />

    <section class="section-panel not-found">
      <p>你可以回到首页，继续查看统计卡片、提醒和记录表格。</p>
      <RouterLink class="not-found__link" to="/dashboard">返回首页概览</RouterLink>
    </section>
  </div>
</template>

<style scoped>
.not-found {
  display: grid;
  gap: 12px;
}

.not-found p {
  margin: 0;
  color: var(--muted);
  line-height: 1.6;
}

.not-found__link {
  width: fit-content;
  padding: 10px 14px;
  border: 2px solid var(--ink);
  border-radius: 16px;
  background: var(--sky);
  font-weight: 800;
}
</style>
