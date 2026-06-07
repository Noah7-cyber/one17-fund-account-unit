<template>
  <aside class="sidebar">
    <div class="sidebar-logo"></div>
    <div class="nav-active-bg" id="navBg" :style="{ top: navBgTop + 'px' }"></div>
    <nav class="nav-items" id="navItems">
      <router-link to="/" class="nav-item" active-class="active" @click="updateBg(0)">
        <svg viewBox="0 0 24 24" fill="none"><path d="M10 3H3v7h7V3zM21 3h-7v7h7V3zM21 14h-7v7h7v-7zM10 14H3v7h7v-7z" fill="currentColor"/></svg>
        <span>Dashboard</span>
      </router-link>
      <router-link to="/financial-records" class="nav-item" active-class="active" @click="updateBg(1)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z"/></svg>
        <span>Financial Records</span>
      </router-link>
      <router-link to="/financial-records" class="nav-item" active-class="active" @click="updateBg(2)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/><path d="M12 6v6l4 2" stroke-linecap="round"/></svg>
        <span>Expenses &amp; Advances</span>
      </router-link>
      <router-link to="/capex" class="nav-item" active-class="active" @click="updateBg(3)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 3h18v18H3z"/><path d="M3 9h18"/><path d="M9 3v18"/></svg>
        <span>CAPEX</span>
      </router-link>
      <router-link to="/payables-receivables" class="nav-item" active-class="active" @click="updateBg(4)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 16l-4-4 4-4M17 8l4 4-4 4M14 3l-4 18" stroke-linecap="round"/></svg>
        <span>Payable &amp; Receivables</span>
      </router-link>
      <router-link to="/budget-tracker" class="nav-item" active-class="active" @click="updateBg(5)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 3v9l6 3"/><path d="M12 3a9 9 0 11-3 17.3"/></svg>
        <span>Budget Tracker</span>
      </router-link>
      <router-link to="/tax-compliance" class="nav-item" active-class="active" @click="updateBg(6)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 12l2 2 4-4"/></svg>
        <span>Tax &amp; Compliance</span>
      </router-link>
      <router-link to="/audit-support" class="nav-item" active-class="active" @click="updateBg(7)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>
        <span>Audit Support</span>
      </router-link>
    </nav>
  </aside>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const navBgTop = ref(151)
const navTops = [151, 215, 279, 343, 407, 471, 535, 599]

const updateBg = (idx) => {
  navBgTop.value = navTops[idx]
}

const updateBasedOnRoute = () => {
    switch (route.path) {
        case '/': updateBg(0); break;
        case '/financial-records': updateBg(1); break;
        case '/expenses-advances': updateBg(2); break; // handled in financial records but nav has it
        case '/capex': updateBg(3); break;
        case '/payables-receivables': updateBg(4); break;
        case '/budget-tracker': updateBg(5); break;
        case '/tax-compliance': updateBg(6); break;
        case '/audit-support': updateBg(7); break;
    }
}

onMounted(updateBasedOnRoute)
watch(() => route.path, updateBasedOnRoute)
</script>

<style scoped>
.nav-item {
    text-decoration: none;
}
.nav-item svg { stroke: #fff; }
.nav-item.active svg path,
.nav-item.active svg circle,
.nav-item.active svg rect { stroke: #fff; }
</style>
