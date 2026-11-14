<template>
  <div class="bg-white rounded-2xl p-6 border border-dashed border-purple-200 text-center">
    <div class="flex justify-center mb-4">
      <div class="bg-purple-50 p-4 rounded-full">
        <Activity class="w-8 h-8 text-purple-400" />
      </div>
    </div>

    <h4 class="font-bold text-gray-900 mb-1">Belum Ada Riwayat Breeding</h4>
    <p class="text-gray-500 text-sm max-w-md mx-auto">
      Domba ini belum memiliki riwayat perkawinan yang tercatat.
    </p>
  </div>
</template>

<script setup>
import { Activity } from 'lucide-vue-next'
</script>
