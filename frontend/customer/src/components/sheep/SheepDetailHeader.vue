<template>
  <div>
    <!-- Back Button -->
    <div class="flex items-center gap-3 mb-4">
      <button @click="goBack" class="bg-white p-3 rounded-xl shadow hover:shadow-lg">
        <ArrowLeft class="w-5 h-5 text-gray-700" />
      </button>

      <h2 class="text-2xl font-bold text-gray-900">Detail Domba</h2>
    </div>

    <!-- PHOTO SLIDER -->
    <div class="relative rounded-3xl overflow-hidden shadow-xl bg-black">
      <img
        :src="currentImage"
        class="w-full h-65 md:h-90 object-contain bg-black transition-opacity duration-500"
      />

      <!-- DOT INDICATOR -->
      <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        <span
          v-for="(img, index) in images"
          :key="index"
          class="w-2 h-2 rounded-full"
          :class="index === currentIndex ? 'bg-white' : 'bg-white/40'"
        />
      </div>
    </div>

    <!-- INFO -->
    <div class="mt-6 text-center space-y-3">
      <h3 class="text-2xl font-bold text-gray-900">
        {{ sheep.nama_product }}
      </h3>

      <div class="flex justify-center gap-2 flex-wrap">
        <span class="px-3 py-1 rounded-full text-sm bg-yellow-100 text-gray-700">
          {{ sheep.kode_product }}
        </span>
        <span class="px-3 py-1 rounded-full text-sm bg-emerald-100 text-emerald-700">
          {{ sheep.type_product }}
        </span>
        <span class="px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-700">
          {{ sheep.jenis_product }}
        </span>
        <span class="px-3 py-1 rounded-full text-sm bg-purple-100 text-purple-700">
          {{ sheep.gender }}
        </span>
      </div>

      <!-- STATS -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
        <div class="bg-gray-50 rounded-xl p-4">
          <p class="text-sm text-gray-500">Bobot</p>
          <p class="text-xl font-bold">{{ sheep.bobot }} Kg</p>
        </div>

        <div class="bg-gray-50 rounded-xl p-4">
          <p class="text-sm text-gray-500">Investasi</p>
          <p class="text-xl font-bold">
            {{ formatRupiah(sheep.total_investasi) }}
          </p>
        </div>

        <div class="bg-gray-50 rounded-xl p-4">
          <p class="text-sm text-emerald-600">Status</p>
          <p class="text-xl font-bold text-emerald-700">
            {{ sheep.status }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ArrowLeft } from 'lucide-vue-next'
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const goBack = () => router.back()

const props = defineProps({
  sheep: {
    type: Object,
    required: true,
  },
})

const images = computed(() =>
  [props.sheep.photo1, props.sheep.photo2, props.sheep.photo3].filter(Boolean),
)

const currentIndex = ref(0)
const currentImage = computed(() => images.value[currentIndex.value])

let interval = null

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

const formatRupiah = (value) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(value)
</script>
