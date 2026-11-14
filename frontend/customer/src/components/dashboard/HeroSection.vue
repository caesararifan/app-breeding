<!-- src/components/dashboard/HeroSection.vue -->
<template>
  <div
    class="bg-linear-to-br from-orange-500 via-amber-500 to-yellow-500 rounded-3xl p-8 text-white relative overflow-hidden"
  >
    <!-- Background Decorations -->
    <div class="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
    <div class="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>

    <div class="relative z-10">
      <div class="flex items-center gap-3 mb-4">
        <div class="bg-white/20 p-3 rounded-2xl backdrop-blur-sm">
          <img :src="logoNusaqu" alt="Logo Nusaqu" class="w-8 h-12" />
        </div>
        <div>
          <h1 class="text-3xl font-bold">Kemitraan Breeding Domba</h1>
          <p v-if="isLogin" class="text-orange-100">{{ username }}</p>
          <p v-else class="text-orange-100">Login Terlebih Dahulu</p>
        </div>
      </div>

      <div class="mt-6">
        <p class="text-orange-100 text-sm mb-2">Total Nilai Kemitraan</p>
        <h2 class="text-4xl font-bold">
          <span v-if="!loading">
            {{ formatRupiah(totalInvestment) }}
          </span>
          <span v-else class="text-orange-200 text-xl"> Loading... </span>
        </h2>
        <div class="flex items-center gap-2 mt-2">
          <span class="text-orange-100">
            <a href="#" @click.prevent="showComingSoon"
              >Klik disini untuk melihat dokumen kemitraan</a
            ></span
          >
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import logoNusaqu from '@/assets/logo_nusaqu.png'
import { useAuthStore } from '@/stores/authStore'
import { useSheepStore } from '@/stores/sheepStore'
import { storeToRefs } from 'pinia'
import { useToast } from 'primevue'
import { ref, watch } from 'vue'

const toast = useToast()

const showComingSoon = () => {
  toast.add({
    severity: 'info',
    summary: 'Fitur Belum Tersedia',
    detail: 'Dokumen kemitraan akan tersedia di update selanjutnya',
    life: 3000,
  })
}

const sheepStore = useSheepStore()
const { totalInvestment } = storeToRefs(sheepStore)
const loading = ref(true)
const authStore = useAuthStore()
const { username, isLogin } = storeToRefs(authStore)

const formatRupiah = (value) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(value)
}

watch(
  () => authStore.idUser,
  async (userId) => {
    if (!userId) {
      loading.value = false
      return
    }

    loading.value = true
    await sheepStore.fetchTotalInvestment(userId)
    loading.value = false
  },
  { immediate: true },
)
</script>
