<template>
  <header class="site-header" role="banner">
    <div class="header-inner container">
      <router-link to="/" class="brand-link">TicketApp</router-link>

      <nav :class="['nav', { open: isOpen }]" aria-label="Primary Navigation">
        <router-link to="/" @click="closeMenu">Home</router-link>

        <template v-if="authenticated">
          <router-link to="/dashboard" @click="closeMenu"
            >Dashboard</router-link
          >
          <router-link to="/tickets" @click="closeMenu">Tickets</router-link>
          <button class="logout-btn" @click="handleLogout">Logout</button>
        </template>

        <template v-else>
          <router-link to="/auth/login" @click="closeMenu">Login</router-link>
          <router-link
            to="/auth/signup"
            class="get-started-btn"
            @click="closeMenu"
            >Get Started</router-link
          >
        </template>
      </nav>

      <button
        class="menu-toggle"
        aria-expanded="false"
        :aria-expanded="isOpen.toString()"
        @click="toggleMenu"
      >
        <span class="hamburger" aria-hidden="true"></span>
      </button>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import { useRouter, useRoute } from "vue-router";
import { isAuthenticated, logout as doLogout } from "../utils/auth";

const isOpen = ref(false);
const authenticated = ref(isAuthenticated());
const router = useRouter();
const route = useRoute();

onMounted(() => {
  // ensure correct state on mount
  authenticated.value = isAuthenticated();
});

watch(route, () => {
  isOpen.value = false;
  authenticated.value = isAuthenticated();
});

function toggleMenu() {
  isOpen.value = !isOpen.value;
}

function closeMenu() {
  isOpen.value = false;
}

function handleLogout() {
  doLogout();
  authenticated.value = false;
  router.push("/");
}
</script>
