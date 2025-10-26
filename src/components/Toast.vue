<template>
  <div v-if="message" :class="['toast', type]" role="status" aria-live="polite">
    {{ message }}
  </div>
</template>

<script setup>
import { defineProps } from "vue";
const props = defineProps({
  message: String,
  type: { type: String, default: "success" },
});
</script>

<style scoped>
.toast {
  position: fixed;
  right: 20px;
  bottom: 20px;
  padding: 12px 16px;
  border-radius: 8px;
  color: #fff;
  z-index: 9999;
  box-shadow: 0 6px 20px rgba(2, 6, 23, 0.2);
}
.toast.success {
  background: #059669;
}
.toast.error {
  background: #ef4444;
}
</style>
