<!-- src/components/dashboard/SheepList.vue -->
<template>
  <div>
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-xl font-bold text-gray-900">Riwayat Investasi Anda</h3>
      <span class="text-sm text-gray-500"> {{ investData.length || 0 }} Investasi </span>
    </div>

    <!-- EMPTY STATE -->
    <div
      v-if="!loading && investData.length === 0"
      class="bg-white rounded-2xl p-10 text-center shadow border border-dashed border-emerald-200"
    >
      <div class="flex flex-col items-center gap-4">
        <div class="bg-amber-100 p-4 rounded-full">
          <i class="pi pi-users text-amber-600 text-3xl"></i>
        </div>

        <h3 class="text-xl font-bold text-gray-900">Belum Ada Riwayat Investasi</h3>

        <p class="text-gray-500 max-w-md">
          Mulailah bermitra dengan
          <span class="font-semibold text-amber-600">nusaQu</span>
          sekarang juga dan pantau perkembangan domba Anda secara realtime.
        </p>

        <RouterLink to="/invest">
          <button
            class="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-xl font-semibold transition"
          >
            <a href="wa.me/62895361117333">Mulai Bermitra dengan nusaQu</a>
          </button>
        </RouterLink>
      </div>
    </div>

    <!-- LIST DATA -->
    <div v-else class="space-y-4">
      <InvestCard v-for="invest in investData" :key="invest.kode_product" :invest="invest" />
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '@/stores/authStore'
import { useInvestStore } from '@/stores/investStore'
import { storeToRefs } from 'pinia'
import { ref, watch } from 'vue'
import InvestCard from '../invest/InvestCard.vue'

const authStore = useAuthStore()
const investStore = useInvestStore()
const { investData } = storeToRefs(investStore)

const loading = ref(true)

watch(
  () => authStore.idUser,
  async (userId) => {
    if (!userId) {
      loading.value = false
      return
    }

    loading.value = true
    await investStore.getRiwayatInvestasi(userId)
    loading.value = false
  },
  { immediate: true },
)
</script>
