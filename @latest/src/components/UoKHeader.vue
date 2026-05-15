<template>
  <header class="uok-header">
    <div class="brand">
      <img class="brand-logo" src="/favicon.ico" alt="UoK Kigali" />
      <div>
        <div class="brand-title">University of Kigali</div>
        <div class="brand-subtitle">Faculties & Programs</div>
      </div>
    </div>

    <nav class="menu">
      <router-link class="menu-link" to="/">Home</router-link>
      <router-link class="menu-link" to="/faculties">Faculties</router-link>
      <router-link class="menu-link" to="/login">Login</router-link>
    </nav>
  </header>
</template>

<style scoped>
.uok-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 20px;
  background: #0b2a4a;
  color: white;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-logo {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: white;
  padding: 6px;
}

.brand-title {
  font-weight: 800;
  line-height: 1.1;
}

.brand-subtitle {
  font-size: 12px;
  opacity: 0.85;
}

.menu {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}

.menu-link {
  color: white;
  text-decoration: none;
  padding: 8px 10px;
  border-radius: 10px;
}

.menu-link:hover {
  background: rgba(255, 255, 255, 0.12);
}
</style>

