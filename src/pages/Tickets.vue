<template>
  <section class="tickets container" aria-labelledby="tickets-heading">
    <h2 id="tickets-heading" class="center-title">Manage Tickets</h2>

    <div class="ticket-form-section">
      <TicketForm :existingTicket="editing" @save="saveTicket" />
    </div>

    <div :class="['ticket-list', tickets.length === 1 ? 'single' : '']">
      <p v-if="tickets.length === 0" class="empty">
        No tickets yet. Create your first one!
      </p>

      <TicketCard
        v-for="t in tickets"
        :key="t.id"
        :ticket="t"
        @edit="startEdit"
        @delete="requestDelete"
      />
    </div>

    <Modal
      :open="confirmOpen"
      title="Delete ticket"
      message="Are you sure you want to delete this ticket? This action cannot be undone."
      @confirm="confirmDelete"
      @cancel="cancelDelete"
    />

    <Toast v-if="toast" :message="toast.message" :type="toast.type" />
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import TicketForm from "../components/TicketForm.vue";
import TicketCard from "../components/TicketCard.vue";
import Modal from "../components/Modal.vue";
import Toast from "../components/Toast.vue";

const tickets = ref([]);
const editing = ref(null);
const confirmOpen = ref(false);
const toDelete = ref(null);
const toast = ref(null);

onMounted(() => {
  tickets.value = JSON.parse(localStorage.getItem("ticketapp_tickets") || "[]");
});

function saveTickets(list) {
  localStorage.setItem("ticketapp_tickets", JSON.stringify(list));
  tickets.value = list;
}

function saveTicket(payload) {
  try {
    if (editing.value) {
      const updated = tickets.value.map((t) =>
        t.id === payload.id ? payload : t
      );
      saveTickets(updated);
      toast.value = {
        message: "Ticket updated successfully.",
        type: "success",
      };
      editing.value = null;
    } else {
      const newTicket = { ...payload, id: Date.now() };
      const updated = [...tickets.value, newTicket];
      saveTickets(updated);
      toast.value = {
        message: "Ticket created successfully.",
        type: "success",
      };
    }
  } catch (err) {
    toast.value = { message: "Failed to save ticket.", type: "error" };
  } finally {
    setTimeout(() => (toast.value = null), 3000);
  }
}

function startEdit(ticket) {
  editing.value = { ...ticket };
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function requestDelete(ticket) {
  toDelete.value = ticket;
  confirmOpen.value = true;
}

function confirmDelete() {
  try {
    const updated = tickets.value.filter((t) => t.id !== toDelete.value.id);
    saveTickets(updated);
    toast.value = { message: "Ticket deleted.", type: "success" };
  } catch {
    toast.value = { message: "Failed to delete ticket.", type: "error" };
  } finally {
    confirmOpen.value = false;
    toDelete.value = null;
    setTimeout(() => (toast.value = null), 3000);
  }
}

function cancelDelete() {
  confirmOpen.value = false;
  toDelete.value = null;
}
</script>
