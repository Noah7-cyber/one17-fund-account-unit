<template>
  <div style="display:flex;min-height:100vh;width:100%">
    <Sidebar />
    <div class="main">
      <Header />
      <div class="content">
        <router-view />
      </div>
    </div>
    <Modals />
  </div>
</template>

<script setup>
import Sidebar from './components/Sidebar.vue'
import Header from './components/Header.vue'
import Modals from './components/Modals.vue'
</script>
