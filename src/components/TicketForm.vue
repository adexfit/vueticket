<template>
  <form class="ticket-form" @submit.prevent="submit">
    <h2>{{ existingTicket ? "Edit Ticket" : "Create Ticket" }}</h2>

    <div class="form-group">
      <label for="title">Title *</label>
      <input id="title" v-model="form.title" />
      <small v-if="errors.title" class="error">{{ errors.title }}</small>
    </div>

    <div class="form-group">
      <label for="status">Status *</label>
      <select id="status" v-model="form.status">
        <option value="">Select status</option>
        <option value="open">Open</option>
        <option value="in_progress">In Progress</option>
        <option value="closed">Closed</option>
      </select>
      <small v-if="errors.status" class="error">{{ errors.status }}</small>
    </div>

    <div class="form-group">
      <label for="desc">Description</label>
      <textarea id="desc" v-model="form.description"></textarea>
      <small v-if="errors.description" class="error">{{
        errors.description
      }}</small>
    </div>

    <button type="submit" class="primary-btn">
      {{ existingTicket ? "Update" : "Create" }}
    </button>
  </form>
</template>

<script setup>
import { ref, watch } from "vue";
const props = defineProps({
  existingTicket: { type: Object, default: null },
});
const emit = defineEmits(["save"]);

const form = ref({
  title: "",
  status: "open",
  description: "",
});
const errors = ref({});

watch(
  () => props.existingTicket,
  (val) => {
    if (val) {
      form.value = {
        title: val.title || "",
        status: val.status || "open",
        description: val.description || "",
      };
    } else {
      form.value = { title: "", status: "open", description: "" };
    }
  },
  { immediate: true }
);

function validate() {
  const e = {};
  if (!form.value.title || !form.value.title.trim())
    e.title = "Title is required.";
  if (!["open", "in_progress", "closed"].includes(form.value.status))
    e.status = "Status must be open, in_progress, or closed.";
  if (form.value.description && form.value.description.length > 1000)
    e.description = "Description too long.";
  errors.value = e;
  return Object.keys(e).length === 0;
}

function submit() {
  if (!validate()) return;
  const payload = {
    id: props.existingTicket ? props.existingTicket.id : Date.now(),
    title: form.value.title.trim(),
    status: form.value.status,
    description: form.value.description.trim(),
    createdAt: props.existingTicket
      ? props.existingTicket.createdAt
      : new Date().toISOString(),
  };
  emit("save", payload);
  if (!props.existingTicket) {
    form.value = { title: "", status: "open", description: "" };
  }
}
</script>
