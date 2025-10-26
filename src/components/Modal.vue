<template>
  <div v-if="open" class="modal-overlay" role="dialog" aria-modal="true">
    <div class="modal">
      <h3>{{ title }}</h3>
      <p>{{ message }}</p>
      <div class="modal-actions">
        <button class="primary-btn" @click="onConfirm">Yes, Delete</button>
        <button class="secondary-btn" @click="onCancel">Cancel</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from "vue";
const props = defineProps({
  open: { type: Boolean, required: true },
  title: { type: String, default: "Confirm" },
  message: { type: String, default: "Are you sure?" },
});
const emit = defineEmits(["confirm", "cancel"]);

function onConfirm() {
  emit("confirm");
}
function onCancel() {
  emit("cancel");
}
</script>
