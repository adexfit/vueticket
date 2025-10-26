<template>
  <section class="dashboard container" aria-labelledby="dashboard-heading">
    <h2 id="dashboard-heading">
      Welcome{{ userEmail ? ", " + userEmail : "" }}
    </h2>

    <div class="stats-grid">
      <div class="stat-card">
        <h3>Total Tickets</h3>
        <p>{{ total }}</p>
      </div>
      <div class="stat-card">
        <h3>Open</h3>
        <p>{{ open }}</p>
      </div>
      <div class="stat-card">
        <h3>In Progress</h3>
        <p>{{ inProgress }}</p>
      </div>
      <div class="stat-card">
        <h3>Resolved</h3>
        <p>{{ closed }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { getCurrentUser } from "../utils/auth";

const total = ref(0);
const open = ref(0);
const inProgress = ref(0);
const closed = ref(0);
const userEmail = getCurrentUser()?.email || null;

onMounted(() => {
  const stored = JSON.parse(localStorage.getItem("ticketapp_tickets") || "[]");
  total.value = stored.length;
  open.value = stored.filter((t) => t.status === "open").length;
  inProgress.value = stored.filter((t) => t.status === "in_progress").length;
  closed.value = stored.filter((t) => t.status === "closed").length;
});
</script>
