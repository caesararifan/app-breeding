<template>
  <div class="space-y-6 animate-fadeIn">
    <!-- HEADER -->
    <SheepDetailHeader v-if="!loading && sheep" :sheep="sheep" />
    <SheepDetailHeaderSkeleton v-else />

    <!-- PROFIT -->
    <ProfitComponent
      v-if="!loading && sheep?.finance"
      :finance="sheep.finance"
      :status="sheep.status"
    />
    <ProfitEmptyState v-else-if="!loading && !sheep?.finance" />
    <ProfitComponentSkeleton v-else />

    <!-- TIMBANGAN -->
    <TimbanganComponent
      v-if="!loading && sheep?.timbangan?.length"
      :timbangan="sheep.timbangan"
      :kodeProduct="sheep.kode_product"
    />

    <TimbanganEmptyState v-else-if="!loading" />

    <TimbanganComponentSkeleton v-else />

    <!-- HEALTH -->
    <HealthStatus
      v-if="!loading && sheep?.health && Object.keys(sheep.health).length"
      :health="sheep.health"
    />
    <HealthEmptyState v-else-if="!loading" />
    <HealthStatusSkeleton v-else />

    <!-- BREEDING -->
    <BreedingInfo
      v-if="!loading && sheep?.breeding_as_female?.length"
      :breeding="sheep.breeding_as_female"
    />

    <BreedingEmptyState v-else-if="!loading && !sheep?.breeding_as_female?.length" />
    <BreedingInfoSkeleton v-else />
  </div>
</template>
<script setup>
import BreedingEmptyState from '@/components/emptypage/BreedingEmptyState.vue'
import HealthEmptyState from '@/components/emptypage/HealthEmptyState.vue'
import ProfitEmptyState from '@/components/emptypage/ProfitEmptyState.vue'
import TimbanganEmptyState from '@/components/emptypage/TimbanganEmptyState.vue'
import ProfitComponent from '@/components/profit/ProfitComponent.vue'
import BreedingInfo from '@/components/sheep/BreedingInfo.vue'
import HealthStatus from '@/components/sheep/HealthStatus.vue'
import SheepDetailHeader from '@/components/sheep/SheepDetailHeader.vue'
import BreedingInfoSkeleton from '@/components/skeleton/BreedingInfoSkeleton.vue'
import HealthStatusSkeleton from '@/components/skeleton/HealthStatusSkeleton.vue'
import ProfitComponentSkeleton from '@/components/skeleton/ProfitComponentSkeleton.vue'
import SheepDetailHeaderSkeleton from '@/components/skeleton/SheepDetailHeaderSkeleton.vue'
import TimbanganComponentSkeleton from '@/components/skeleton/TimbanganComponentSkeleton.vue'
import TimbanganComponent from '@/components/timbangan/TimbanganComponent.vue'
import { useSheepStore } from '@/stores/sheepStore'
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const sheepStore = useSheepStore()
const loading = ref(true)

const sheep = ref(null)

onMounted(async () => {
  try {
    const response = await sheepStore.getDetailProduct(route.params.kode_product)
    console.log(response)
    sheep.value = response
  } catch (error) {
    console.log(error.response.message)
  } finally {
    loading.value = false
  }
})
</script>
