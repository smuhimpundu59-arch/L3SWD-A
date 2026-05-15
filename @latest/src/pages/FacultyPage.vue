<template>
  <div v-if="faculty" class="faculty">
    <div class="top">
      <div>
        <h1>{{ faculty.name }}</h1>
        <p class="lead">{{ faculty.description }}</p>
      </div>
      <router-link class="back" to="/faculties">← Back to faculties</router-link>
    </div>

    <section class="section">
      <h2>Highlights</h2>
      <ul class="list">
        <li v-for="h in faculty.highlights" :key="h">{{ h }}</li>
      </ul>
    </section>
  </div>

  <div v-else class="faculty">
    <h1>Faculty not found</h1>
    <p class="lead">The requested faculty does not exist.</p>
    <router-link class="back" to="/faculties">← Back to faculties</router-link>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { getFacultyBySlug } from '@/data/faculties';

const route = useRoute();

const faculty = computed(() => {
  const slug = String(route.params.slug ?? '');
  return getFacultyBySlug(slug);
});
</script>

<style scoped>
.faculty {
  padding: 20px;
}

.top {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

h1 {
  margin: 0;
  color: #0b2a4a;
  font-size: 30px;
}

.lead {
  margin: 10px 0 0;
  color: #334155;
  line-height: 1.6;
}

.back {
  align-self: flex-start;
  margin-top: 8px;
  text-decoration: none;
  color: white;
  background: #0b2a4a;
  padding: 10px 14px;
  border-radius: 12px;
  font-weight: 700;
}

.section {
  margin-top: 18px;
  border: 1px solid #e5e7eb;
  border-radius: 18px;
  padding: 16px;
  background: white;
}

.section h2 {
  margin: 0 0 10px;
  color: #0b2a4a;
}

.list {
  margin: 0;
  padding-left: 18px;
  color: #334155;
  line-height: 1.8;
}
</style>

