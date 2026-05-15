<template>
  <div class="login">
    <h1>Login</h1>
    <p class="lead">This is a demo UI. No backend authentication is connected.</p>

    <form class="form" @submit.prevent="onSubmit">
      <label>
        <span>Email</span>
        <input v-model="email" type="email" required placeholder="name@example.com" />
      </label>

      <label>
        <span>Password</span>
        <input v-model="password" type="password" required placeholder="••••••••" />
      </label>

      <button class="btn primary" type="submit">Sign in</button>

      <div v-if="message" class="message">{{ message }}</div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const email = ref('');
const password = ref('');
const message = ref<string>('');

function onSubmit() {
  // Minimal demo behavior
  if (email.value.trim().length < 3 || password.value.trim().length < 3) {
    message.value = 'Please enter a valid email and password.';
    return;
  }

  message.value = 'Login successful (demo). Redirecting...';
  setTimeout(() => {
    router.push('/');
  }, 900);
}
</script>

<style scoped>
.login {
  padding: 20px;
  max-width: 720px;
  margin: 0 auto;
}

h1 {
  margin: 0;
  color: #0b2a4a;
  font-size: 30px;
}

.lead {
  margin: 10px 0 18px;
  color: #334155;
}

.form {
  display: grid;
  gap: 12px;
  border: 1px solid #e5e7eb;
  padding: 16px;
  border-radius: 18px;
  background: white;
}

label {
  display: grid;
  gap: 6px;
}

span {
  font-weight: 700;
  color: #0b2a4a;
}

input {
  border: 1px solid #dbeafe;
  border-radius: 12px;
  padding: 10px 12px;
  outline: none;
}

input:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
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
  font-weight: 700;
  border: none;
  cursor: pointer;
}

.btn.primary {
  background: #0b2a4a;
  color: white;
}

.message {
  margin-top: 6px;
  background: #eff6ff;
  color: #1d4ed8;
  border: 1px solid #dbeafe;
  padding: 10px 12px;
  border-radius: 14px;
  font-weight: 600;
}
</style>

