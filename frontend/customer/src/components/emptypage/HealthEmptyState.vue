<template>
  <div class="bg-white rounded-2xl p-6 border border-dashed border-red-200 text-center">
    <div class="flex justify-center mb-4">
      <div class="bg-red-50 p-4 rounded-full">
        <HeartOff class="w-8 h-8 text-red-400" />
      </div>
    </div>

    <h4 class="font-bold text-gray-900 mb-1">Belum Ada Data Kesehatan</h4>
    <p class="text-gray-500 text-sm max-w-md mx-auto">
      Data pemeriksaan kesehatan domba ini belum tersedia. Nantikan informasi selanjutnya
    </p>
  </div>
</template>

<script setup>
import { HeartOff } from 'lucide-vue-next'
</script>
