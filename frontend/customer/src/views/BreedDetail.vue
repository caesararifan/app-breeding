<template>
  <div class="space-y-6">
    <BreedingSummaryCard v-if="breed" :breed="breed" />

    <KehamilanList v-if="breed?.pregnant" :pregnancies="breed.pregnant" />

    <KelahiranList v-if="breed?.birth" :birth="breed.birth" />
  </div>
</template>
<script setup>
import BreedingSummaryCard from '@/components/breeding/BreedingSummaryCard.vue'
import KehamilanList from '@/components/breeding/KehamilanList.vue'
import KelahiranList from '@/components/breeding/KelahiranList.vue'
import { useSheepStore } from '@/stores/sheepStore'
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

const breed = ref(null)
const route = useRoute()
const sheepStore = useSheepStore()
const loading = ref(true)

onMounted(async () => {
  try {
    const response = await sheepStore.getDetailBreeding(route.params.kode_breeding)
    console.log(response)
    breed.value = response
  } catch (error) {
    console.log(error.response.message)
  } finally {
    loading.value = false
  }
})
</script>
