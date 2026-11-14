<!-- src/components/dashboard/SheepList.vue -->
<template>
  <div>
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-xl font-bold text-gray-900">Domba Investasi Anda</h3>
      <span class="text-sm text-gray-500"> {{ sheepData.length || 0 }} Domba </span>
    </div>

    <!-- EMPTY STATE -->
    <div
      v-if="!loading && (sheepData?.length ?? 0) === 0"
      class="bg-white rounded-2xl p-10 text-center shadow border border-dashed border-emerald-200"
    >
      <div class="flex flex-col items-center gap-4">
        <div class="bg-amber-100 p-4 rounded-full">
          <i class="pi pi-users text-amber-600 text-3xl"></i>
        </div>

        <h3 class="text-xl font-bold text-gray-900">Belum Ada Domba Investasi</h3>

        <p class="text-gray-500 max-w-md">
          Mulailah bermitra dengan
          <span class="font-semibold text-amber-600">nusaQu</span>
          sekarang juga dan pantau perkembangan domba Anda secara realtime.
        </p>

        <button
          class="bg-amber-600 hover:bg-amber-800 text-white px-6 py-3 rounded-xl font-semibold transition"
        >
          <a href="https://wa.me/62895361117333">Mulai Bermitra</a>
        </button>
      </div>
    </div>

    <!-- LIST DATA -->
    <div v-else class="space-y-4">
      <SheepCard v-for="sheep in sheepData" :key="sheep.kode_product" :sheep="sheep" />
    </div>
  </div>
</template>

<script setup>
import SheepCard from '@/components/sheep/SheepCard.vue'

defineProps({
  sheepData: {
    type: Array,
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: false,
  },
})
</script>
