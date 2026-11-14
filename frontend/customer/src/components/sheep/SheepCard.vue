<!-- src/components/sheep/SheepCard.vue -->
<template>
  <RouterLink
    :to="`/goats/${props.sheep.kode_product}`"
    class="bg-white rounded-2xl p-5 shadow-lg border font-bold border-gray-100 hover:shadow-xl hover:border-emerald-200 transition-all cursor-pointer group block"
  >
    <div class="flex gap-4">
      <div class="relative w-24 h-24 rounded-xl overflow-hidden">
        <img
          :src="currentImage"
          class="w-full h-full object-cover transition-opacity duration-500"
        />

        <!-- DOT -->
        <div class="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-1">
          <span
            v-for="(img, index) in images"
            :key="index"
            class="w-1.5 h-1.5 rounded-full"
            :class="index === currentIndex ? 'bg-white' : 'bg-white/40'"
          ></span>
        </div>

        <div
          class="absolute top-1 right-1 bg-emerald-500 text-white text-xs px-2 py-1 rounded-full font-medium"
        >
          {{ sheep.kode_product }}
        </div>
      </div>

      <div class="flex-1">
        <h4 class="font-bold text-gray-900 text-lg mb-1 group-hover:text-emerald-600">
          {{ sheep.type_product }}
        </h4>

        <div class="flex flex-wrap gap-2 mb-3">
          <span class="bg-blue-50 text-blue-700 text-xs px-3 py-1 rounded-full">
            {{ sheep.jenis_product }}
          </span>
          <span class="bg-purple-50 text-purple-700 text-xs px-3 py-1 rounded-full">
            {{ sheep.gender }}
          </span>
          <span
            v-if="sheep.status === 'Mati'"
            class="text-xs text-red-500 bg-green-100 px-3 py-1 rounded-full"
          >
            {{ sheep.status }}
          </span>
          <span
            v-else-if="sheep.status === 'Hidup'"
            class="text-xs text-yellow-500 bg-green-100 px-3 py-1 rounded-full"
          >
            {{ sheep.status }}
          </span>
          <span
            v-else-if="sheep.status === 'Terjual'"
            class="text-xs text-green-500 bg-green-100 px-3 py-1 rounded-full"
          >
            {{ sheep.status }}
          </span>
        </div>

        <div class="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p class="text-gray-500">Total Investasi</p>
            <p class="font-bold text-gray-900">
              {{ formatRupiah(sheep.total_investasi) }}
            </p>
          </div>
          <div>
            <p class="text-gray-500">Bobot</p>
            <p class="font-bold text-gray-900">{{ sheep.bobot }} Kg</p>
          </div>
        </div>
      </div>

      <ChevronRight class="w-6 h-6 text-gray-400 group-hover:text-emerald-600" />
    </div>
  </RouterLink>
</template>

<script setup>
import { ChevronRight } from 'lucide-vue-next'
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  sheep: {
    type: Object,
    required: true,
  },
})

const formatRupiah = (value) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(value)

const images = computed(() =>
  [props.sheep.photo1, props.sheep.photo2, props.sheep.photo3].filter(Boolean),
)

const currentIndex = ref(0)
const currentImage = computed(() => images.value[currentIndex.value])

let interval

onMounted(() => {
  if (images.value.length > 1) {
    interval = setInterval(() => {
      currentIndex.value = (currentIndex.value + 1) % images.value.length
    }, 3000)
  }
})

onUnmounted(() => {
  if (interval) clearInterval(interval)
})
</script>
