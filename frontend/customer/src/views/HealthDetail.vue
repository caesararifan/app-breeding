<template>
  <div class="space-y-6 animate-fadeIn">
    <!-- Header -->
    <HealthDetailHeader v-if="!loading && health" :health="health" />
    <HealthDetailHeaderSkeleton v-else />

    <PenangananList v-if="!loading && health?.penanganan?.length" :penanganan="health.penanganan" />
    <PenangananListSkeleton v-else-if="loading" />
  </div>
</template>
<script setup>
import HealthDetailHeader from '@/components/health/HealthDetailHeader.vue'
import PenangananList from '@/components/health/PenangananList.vue'
import HealthDetailHeaderSkeleton from '@/components/skeleton/HealthDetailHeaderSkeleton.vue'
import PenangananListSkeleton from '@/components/skeleton/PenangananListSkeleton.vue'
import { useSheepStore } from '@/stores/sheepStore'
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

const health = ref(null)
const route = useRoute()
const sheepStore = useSheepStore()
const loading = ref(true)

onMounted(async () => {
  try {
    const response = await sheepStore.getDetailHealth(route.params.kode_kesehatan)
    console.log(response)
    health.value = response
  } catch (error) {
    console.log(error.response.message)
  } finally {
    loading.value = false
  }
})
</script>
