<template>
  <div class="faculties">
    <h1>Faculties</h1>
    <p class="lead">Select a faculty to view details.</p>

    <div class="cards">
      <router-link
        v-for="f in faculties"
        :key="f.slug"
        class="card"
        :to="`/faculties/${f.slug}`"
      >
        <div class="card-title">{{ f.name }}</div>
        <div class="card-desc">{{ f.description }}</div>
        <div class="chips">
          <span v-for="h in f.highlights" :key="h" class="chip">{{ h }}</span>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { faculties as facultiesData } from '@/data/faculties';

const faculties = facultiesData;
</script>

<style scoped>
.faculties {
  padding: 20px;
}

h1 {
  margin: 0;
  color: #0b2a4a;
  font-size: 30px;
}

.lead {
  margin: 8px 0 18px;
  color: #334155;
}

.cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

@media (max-width: 900px) {
  .cards {
    grid-template-columns: 1fr;
  }
}

.card {
  border-radius: 18px;
  border: 1px solid #e5e7eb;
  padding: 14px;
  background: white;
  text-decoration: none;
  color: inherit;
  display: grid;
  gap: 8px;
}

.card:hover {
  background: #f8fafc;
}

.card-title {
  font-weight: 900;
  color: #0b2a4a;
}

.card-desc {
  color: #475569;
  line-height: 1.5;
  font-size: 14px;
}

.chips {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.chip {
  font-size: 12px;
  padding: 6px 10px;
  border-radius: 999px;
  background: #eff6ff;
  color: #1d4ed8;
  border: 1px solid #dbeafe;
}
</style>

