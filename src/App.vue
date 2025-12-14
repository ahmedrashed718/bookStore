<template>
  <div id="app">
    <AppNavbar />
    <main>
      <router-view />
    </main>
    <ToastContainer />
  </div>
</template>

<script setup>
import AppNavbar from './components/AppNavbar.vue'
import ToastContainer from './components/ToastContainer.vue'
</script>

<style scoped>
main {
  min-height: calc(100vh - 76px);
  padding: 0;
  display: flex;
  flex-direction: column;
}
</style>

