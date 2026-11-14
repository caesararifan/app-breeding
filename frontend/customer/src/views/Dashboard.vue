<!-- src/views/Dashboard.vue -->
<template>
  <div class="space-y-6 animate-fadeIn">
    <HeroSection />
    <StatsGrid
      :total-sheep="stats.totalSheep"
      :active-breeding="stats.activeBreeding"
      :total-offspring="stats.totalOffspring"
    />
    <InvestList />
  </div>
</template>

<script setup>
import HeroSection from '@/components/dashboard/HeroSection.vue'
import InvestList from '@/components/dashboard/InvestList.vue'
import StatsGrid from '@/components/dashboard/StatGrid.vue'
import { useAuthStore } from '@/stores/authStore'
import { useSheepStore } from '@/stores/sheepStore'
import { onMounted, ref } from 'vue'

const sheepStore = useSheepStore()
const authStore = useAuthStore()

const stats = ref({
  totalSheep: 0,
  activeBreeding: 0,
  totalOffspring: 0,
})

onMounted(async () => {
  const response = await sheepStore.getDashboardStats(authStore.idUser)
  stats.value = {
    totalSheep: response.total_domba,
    activeBreeding: response.aktif_breeding,
    totalOffspring: response.total_anakan,
  }
})
</script>
