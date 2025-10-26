import { reactive } from "vue";

const initialSession = (() => {
  try {
    const s = localStorage.getItem("ticketapp_session");
    return s ? JSON.parse(s) : null;
  } catch {
    return null;
  }
})();

const initialUsers = (() => {
  try {
    const u = localStorage.getItem("ticketapp_users");
    return u ? JSON.parse(u) : [];
  } catch {
    return [];
  }
})();

const initialTickets = (() => {
  try {
    const t = localStorage.getItem("ticketapp_tickets");
    return t ? JSON.parse(t) : [];
  } catch {
    return [];
  }
})();

const state = reactive({
  user: initialSession,
  users: initialUsers,
  tickets: initialTickets,
});

const mutations = {
  // Auth
  login(email, password) {
    const found = state.users.find(
      (u) => u.email === email && u.password === password
    );
    if (!found) {
      return { success: false, message: "Invalid email or password." };
    }
    const session = { email: found.email };
    state.user = session;
    localStorage.setItem("ticketapp_session", JSON.stringify(session));
    return { success: true };
  },

  register(email, password) {
    const exists = state.users.some((u) => u.email === email);
    if (exists) return { success: false, message: "Email already registered." };
    const newUser = { email, password };
    state.users.push(newUser);
    localStorage.setItem("ticketapp_users", JSON.stringify(state.users));
    const session = { email };
    state.user = session;
    localStorage.setItem("ticketapp_session", JSON.stringify(session));
    return { success: true };
  },

  logout() {
    state.user = null;
    localStorage.removeItem("ticketapp_session");
  },

  addTicket(ticket) {
    state.tickets.push(ticket);
    localStorage.setItem("ticketapp_tickets", JSON.stringify(state.tickets));
  },

  updateTicket(updated) {
    const idx = state.tickets.findIndex((t) => t.id === updated.id);
    if (idx !== -1) {
      state.tickets[idx] = { ...state.tickets[idx], ...updated };
      localStorage.setItem("ticketapp_tickets", JSON.stringify(state.tickets));
    }
  },

  deleteTicket(id) {
    state.tickets = state.tickets.filter((t) => t.id !== id);
    localStorage.setItem("ticketapp_tickets", JSON.stringify(state.tickets));
  },
};

export default { state, mutations };
