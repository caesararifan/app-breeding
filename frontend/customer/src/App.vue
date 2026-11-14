<!-- src/App.vue -->
<template>
  <div id="app" class="min-h-screen bg-linear-to-br from-gray-50 via-emerald-50 to-teal-50">
    <RouterView :key="$route.fullPath" />
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
</script>

<style scoped>
/* Global styles sudah dihandle di main.css */
</style>
