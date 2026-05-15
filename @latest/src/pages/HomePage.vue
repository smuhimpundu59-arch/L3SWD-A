<template>
  <div class="home">
    <section class="hero">
      <div class="hero-text">
        <h1>University of Kigali</h1>
        <p>
          Discover our faculties, programs, and opportunities for learning and research.
        </p>
        <div class="cta">
          <router-link class="btn primary" to="/faculties">Explore Faculties</router-link>
          <router-link class="btn" to="/login">Student Login</router-link>
        </div>
      </div>
      <div class="hero-card">
        <div class="stat">
          <div class="stat-number">10</div>
          <div class="stat-label">Faculties</div>
        </div>
        <div class="stat">
          <div class="stat-number">Quality</div>
          <div class="stat-label">Teaching & Research</div>
        </div>
        <div class="stat">
          <div class="stat-number">Impact</div>
          <div class="stat-label">Community Development</div>
        </div>
      </div>
    </section>

    <section class="quick">
      <h2>Quick Links</h2>
      <div class="grid">
        <router-link class="tile" to="/faculties">Faculties</router-link>
        <router-link class="tile" to="/login">Login</router-link>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home {
  padding: 20px;
}

.hero {
  display: grid;
  grid-template-columns: 1.3fr 0.9fr;
  gap: 16px;
  align-items: stretch;
}

@media (max-width: 900px) {
  .hero {
    grid-template-columns: 1fr;
  }
}

.hero-text h1 {
  font-size: 42px;
  margin: 0 0 10px;
  color: #0b2a4a;
}

.hero-text p {
  margin: 0 0 16px;
  color: #334155;
  line-height: 1.6;
}

.cta {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 14px;
  border-radius: 12px;
  text-decoration: none;
  background: #e2e8f0;
  color: #0b2a4a;
  font-weight: 600;
}

.btn.primary {
  background: #0b2a4a;
  color: white;
}

.hero-card {
  background: linear-gradient(180deg, #0b2a4a, #0f1f2f);
  border-radius: 18px;
  padding: 18px;
  color: white;
  display: grid;
  gap: 12px;
}

.stat {
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 16px;
  padding: 14px;
}

.stat-number {
  font-size: 24px;
  font-weight: 800;
}

.stat-label {
  font-size: 13px;
  opacity: 0.9;
  margin-top: 4px;
}

.quick {
  margin-top: 22px;
}

.quick h2 {
  margin: 0 0 12px;
  color: #0b2a4a;
}

.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

@media (max-width: 600px) {
  .grid {
    grid-template-columns: 1fr;
  }
}

.tile {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  padding: 14px;
  color: #0b2a4a;
  font-weight: 700;
  text-decoration: none;
}

.tile:hover {
  background: #f8fafc;
}
</style>

