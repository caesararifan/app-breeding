<template>
  <div class="space-y-6">
    <!-- BACK BUTTON SKELETON -->
    <div class="flex items-center gap-3 mb-4">
      <div class="bg-white p-3 rounded-xl shadow">
        <Skeleton width="1.25rem" height="1.25rem" />
      </div>
      <Skeleton width="12rem" height="2rem" borderRadius="0.5rem" />
    </div>

    <!-- INVESTMENT SUMMARY SKELETON -->
    <div class="bg-white rounded-3xl p-6 shadow border border-gray-100 space-y-6">
      <div class="flex justify-between items-start">
        <div class="space-y-2">
          <Skeleton width="8rem" height="1rem" />
          <Skeleton width="10rem" height="2rem" />
        </div>

        <Skeleton width="5rem" height="1.5rem" borderRadius="9999px" />
      </div>

      <!-- GRID INFO SKELETON -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="space-y-2">
          <Skeleton width="8rem" height="1rem" />
          <Skeleton width="9rem" height="1.75rem" />
          <Skeleton width="12rem" height="0.75rem" />
        </div>

        <div class="space-y-2">
          <Skeleton width="6rem" height="1rem" />
          <Skeleton width="7rem" height="1.75rem" />
        </div>

        <div class="space-y-2">
          <Skeleton width="10rem" height="1rem" />
          <Skeleton width="8rem" height="1.75rem" />
        </div>
      </div>
    </div>

    <!-- SHEEP LIST SKELETON -->
    <div class="bg-white rounded-3xl p-6 shadow border border-gray-100">
      <Skeleton width="8rem" height="1.5rem" class="mb-4" />

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div v-for="i in 6" :key="i" class="border border-gray-200 rounded-2xl p-4 space-y-3">
          <!-- Image Skeleton -->
          <Skeleton width="100%" height="12rem" borderRadius="0.75rem" />

          <!-- Content Skeleton -->
          <div class="space-y-2">
            <Skeleton width="7rem" height="1.25rem" />
            <Skeleton width="100%" height="1rem" />
            <Skeleton width="75%" height="1rem" />
          </div>

          <!-- Footer Skeleton -->
          <div class="flex justify-between items-center pt-2">
            <Skeleton width="5rem" height="1rem" />
            <Skeleton width="4rem" height="1.5rem" borderRadius="9999px" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import Skeleton from 'primevue/skeleton'
</script>
