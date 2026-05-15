<template>
  <footer class="uok-footer">
    <div>
      <div class="title">University of Kigali</div>
      <div class="meta">© {{ new Date().getFullYear() }} All rights reserved.</div>
    </div>
    <div class="links">
      <div>Rwanda • Kigali</div>
      <div class="muted">Example footer for the university website UI.</div>
    </div>
  </footer>
</template>

<style scoped>
.uok-footer {
  padding: 20px;
  background: #0f1f2f;
  color: #cbd5e1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.title {
  font-weight: 800;
  color: white;
}

.meta {
  font-size: 13px;
  opacity: 0.9;
  margin-top: 6px;
}

.links {
  text-align: right;
}

.muted {
  font-size: 13px;
  opacity: 0.85;
}
</style>

