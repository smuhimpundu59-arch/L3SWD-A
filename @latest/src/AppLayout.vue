<template>
  <div class="layout">
    <UoKHeader />

    <main class="main">
      <router-view />
    </main>

    <UoKFooter />
  </div>
</template>

<script setup lang="ts">
import UoKHeader from '@/components/UoKHeader.vue';
import UoKFooter from '@/components/UoKFooter.vue';
</script>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main {
  flex: 1;
  background: #f8fafc;
}
</style>

