<template>
  <div class="bg-white rounded-2xl p-6 border border-dashed border-red-200 text-center">
    <div class="flex justify-center mb-4">
      <div class="bg-red-50 p-4 rounded-full">
        <Baby class="w-8 h-8 text-pink-500" />
      </div>
    </div>

    <h4 class="font-bold text-gray-900 mb-1">Belum Memiliki Anakan</h4>
    <p class="text-gray-500 text-sm max-w-md mx-auto">
      Domba ini belum memiliki data anakan. Nantikan informasi selanjutnya.
    </p>
  </div>
</template>

<script setup>
import { Baby } from 'lucide-vue-next'
</script>
