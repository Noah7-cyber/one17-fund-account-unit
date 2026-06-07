<template>
  <header class="header">
    <div class="header-title" id="headerTitle">
      <h1>{{ title }}</h1>
      <span>Company Account Unit</span>
    </div>
    <div class="header-right">
      <div class="search-bar">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7c7c8d" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
        <input type="text" placeholder="Search or type" value="Search or type">
      </div>
      <div class="notification-wrap">
        <svg width="30" height="32" viewBox="0 0 24 24" fill="none"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="#0f151f" stroke-width="1.5"/><path d="M13.73 21a2 2 0 01-3.46 0" stroke="#0f151f" stroke-width="1.5"/></svg>
        <div class="notification-badge">4</div>
      </div>
      <div class="user-info">
        <div class="user-avatar"></div>
        <div class="user-name">
          Planning Manager
          <small>Operational Team</small>
        </div>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0f151f" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const title = computed(() => {
  switch (route.path) {
    case '/': return 'Dashboard'
    case '/financial-records': return 'Financial Records'
    case '/expenses-advances': return 'Expenses & Advances'
    case '/capex': return 'CAPEX Management'
    case '/payables-receivables': return 'Payables & Receivables'
    case '/budget-tracker': return 'Budget Tracker'
    case '/tax-compliance': return 'Tax & Compliance'
    case '/audit-support': return 'Audit Support'
    default: return 'Dashboard'
  }
})
</script>
