<template>
  <section class="landing">
    <div class="hero container" role="region" aria-label="Hero">
      <div class="hero-inner">
        <h1>TicketApp — Manage support tickets effortlessly</h1>
        <p>
          Fast, simple ticket management with a clean UI and all CRUD features.
        </p>

        <div class="hero-buttons">
          <router-link class="btn primary" to="/auth/signup"
            >Get Started</router-link
          >
          <span class="hero-button-spacer" aria-hidden="true" />
          <router-link class="btn" to="/auth/login">Login</router-link>
        </div>
      </div>

      <div class="decor-circle decor-circle-1" aria-hidden="true" />
      <div class="decor-circle decor-circle-2" aria-hidden="true" />

      <svg
        class="wave"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 40 C200 120 400 -20 720 40 C1040 100 1240 20 1440 60 L1440 120 L0 120 Z"
          fill="#f9fafc"
        />
      </svg>
    </div>

    <section class="features container" aria-label="Features">
      <div class="feature-card">
        <h3>Easy Tickets</h3>
        <p>
          Track and resolve tickets efficiently with clear prioritization and
          status workflow.
        </p>
      </div>

      <div class="feature-card">
        <h3>Secure Auth</h3>
        <p>
          Simulated local authentication (stored in localStorage) that persists
          across refresh.
        </p>
      </div>
    </section>
  </section>
</template>

<script setup></script>
