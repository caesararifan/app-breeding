<!-- src/layouts/MainLayout.vue -->
<template>
  <div class="min-h-screen">
    <!-- Header -->
    <AppHeader />

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 py-6">
      <RouterView />
    </main>

    <!-- Offspring Modal -->
    <OffspringModal />
  </div>
</template>

<script setup>
import AppHeader from '@/components/common/AppHeader.vue'
import OffspringModal from '@/components/modals/OffSpringModal.vue'
import { RouterView } from 'vue-router'
</script>
