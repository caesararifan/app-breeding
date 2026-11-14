<!-- src/components/sheep/OffspringList.vue -->
<template>
  <div>
    <h5 class="font-bold text-gray-900 mb-4 flex items-center gap-2">
      <Baby class="w-5 h-5 text-pink-500" />
      Daftar Anakan ({{ children.length }} ekor)
    </h5>

    <div class="grid gap-4">
      <OffSpringCard
        v-for="item in children"
        :key="item.id_product"
        :offspring="item"
        @click="goToDetail(item)"
      />
    </div>
  </div>
</template>

<script setup>
import { Baby } from 'lucide-vue-next'
import { useRouter } from 'vue-router'
import OffSpringCard from '../offspring/OffSpringCard.vue'

defineProps({
  children: {
    type: Array,
    default: () => [],
    required: true,
  },
})

const router = useRouter()

const goToDetail = (item) => {
  router.push({
    name: 'offspring-detail',
    params: {
      kode_product: item.kode_product,
    },
  })
}
</script>
