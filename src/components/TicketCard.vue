<template>
  <article :class="['ticket-card', ticket.status]">
    <h3>{{ ticket.title }}</h3>
    <p>{{ ticket.description || "No description provided." }}</p>
    <span :class="['status', ticket.status]">{{ humanStatus }}</span>
    <div class="actions">
      <button @click="$emit('edit', ticket)">Edit</button>
      <button class="danger" @click="$emit('delete', ticket)">Delete</button>
    </div>
  </article>
</template>

<script setup>
import { computed } from "vue";
const props = defineProps({ ticket: Object });
const humanStatus = computed(() => props.ticket.status.replace("_", " "));
</script>
