import { createRouter, createWebHistory } from "vue-router";
import Landing from "../pages/Landing.vue";
import AuthLogin from "../pages/AuthLogin.vue";
import AuthSignup from "../pages/AuthSignup.vue";
import Dashboard from "../pages/Dashboard.vue";
import Tickets from "../pages/Tickets.vue";

const routes = [
  { path: "/", name: "Landing", component: Landing },
  { path: "/auth/login", name: "AuthLogin", component: AuthLogin },
  { path: "/auth/signup", name: "AuthSignup", component: AuthSignup },
  {
    path: "/dashboard",
    name: "Dashboard",
    component: Dashboard,
    meta: { requiresAuth: true },
  },
  {
    path: "/tickets",
    name: "Tickets",
    component: Tickets,
    meta: { requiresAuth: true },
  },
  { path: "/:catchAll(.*)", redirect: "/" },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// guard: check session key ticketapp_session
router.beforeEach((to) => {
  const session = localStorage.getItem("ticketapp_session");
  const isAuth = !!session;
  if (to.meta.requiresAuth && !isAuth) return { path: "/auth/login" };
  if ((to.path === "/auth/login" || to.path === "/auth/signup") && isAuth)
    return { path: "/dashboard" };
  return true;
});

export default router;
