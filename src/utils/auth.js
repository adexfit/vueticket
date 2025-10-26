// src/utils/auth.js
export const SESSION_KEY = "ticketapp_session";
export const USERS_KEY = "ticketapp_users";

export function isAuthenticated() {
  return !!localStorage.getItem(SESSION_KEY);
}

export function getCurrentUser() {
  const s = localStorage.getItem(SESSION_KEY);
  return s ? JSON.parse(s) : null;
}

export function register(email, password) {
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  if (users.some((u) => u.email === email)) {
    return { success: false, message: "Email already registered." };
  }
  const newUser = { email, password };
  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  localStorage.setItem(SESSION_KEY, JSON.stringify({ email }));
  return { success: true };
}

export function login(email, password) {
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  const found = users.find((u) => u.email === email && u.password === password);
  if (!found) return { success: false, message: "Invalid email or password." };
  localStorage.setItem(SESSION_KEY, JSON.stringify({ email: found.email }));
  return { success: true };
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}
