<!-- src/components/dashboard/StatsGrid.vue -->
<template>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
    <StatCard
      :icon="sheepIcon"
      label="Total Domba"
      :value="totalSheep !== null ? `${totalSheep} Ekor` : '-'"
      color="blue"
    />

    <StatCard
      :icon="breedIcon"
      label="Aktif Breeding"
      :value="activeBreeding !== null ? `${activeBreeding} Domba` : '-'"
      color="purple"
    />

    <StatCard
      :icon="Baby"
      label="Total Anakan"
      :value="totalOffspring !== null ? `${totalOffspring} Domba Anakan` : '-'"
      color="pink"
    />
  </div>
</template>

<script setup>
import breedIcon from '@/assets/pregnant.png'
import sheepIcon from '@/assets/sheep.png'
import StatCard from '@/components/common/StatCard.vue'
import { Baby } from 'lucide-vue-next'

defineProps({
  totalSheep: {
    type: Number,
    required: true,
  },
  activeBreeding: {
    type: Number,
    required: true,
  },
  totalOffspring: {
    type: Number,
    required: true,
  },
})
</script>
