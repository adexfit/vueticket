<template>
  <div class="auth-container">
    <form class="auth-form" @submit.prevent="submit" novalidate>
      <h2>Create Account</h2>
      <p v-if="error" class="error">{{ error }}</p>

      <label for="email">Email</label>
      <input id="email" v-model="email" type="email" required />

      <label for="password">Password</label>
      <input id="password" v-model="password" type="password" required />

      <button class="primary-btn" type="submit">Get Started</button>
    </form>

    <Toast v-if="toast" :message="toast.message" :type="toast.type" />
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import Toast from "../components/Toast.vue";
import { register, isAuthenticated } from "../utils/auth";

const email = ref("");
const password = ref("");
const error = ref("");
const toast = ref(null);
const router = useRouter();

onMounted(() => {
  if (isAuthenticated()) router.push("/dashboard");
});

function submit() {
  error.value = "";
  if (!email.value || !password.value) {
    error.value = "All fields are required.";
    toast.value = { message: error.value, type: "error" };
    setTimeout(() => (toast.value = null), 3000);
    return;
  }
  const res = register(email.value.trim(), password.value);
  if (!res.success) {
    error.value = res.message;
    toast.value = { message: res.message, type: "error" };
    setTimeout(() => (toast.value = null), 3000);
    return;
  }
  toast.value = { message: "Account created", type: "success" };
  setTimeout(() => {
    toast.value = null;
    router.push("/dashboard");
  }, 600);
}
</script>
