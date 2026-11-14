<template>
  <div>
    <!-- Back -->
    <div class="flex items-center gap-3 mb-4">
      <Button
        icon="pi pi-arrow-left"
        @click="goBack"
        class="bg-white p-3 rounded-xl shadow hover:shadow-lg"
      />
      <h2 class="text-2xl font-bold">Detail Kesehatan</h2>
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
        {{ health.kode_kesehatan }}
      </h3>

      <!-- STATS -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
        <div class="bg-gray-50 rounded-xl p-4">
          <p class="text-sm text-gray-500">Judul Pengecekan</p>
          <p class="text-xl font-bold">{{ health.diagnosa }}</p>
        </div>

        <div class="bg-gray-50 rounded-xl p-4">
          <p class="text-sm text-gray-500">Tanggal Pengecekan</p>
          <p class="text-xl font-bold">
            {{ health.check_date }}
          </p>
        </div>

        <div class="bg-gray-50 rounded-xl p-4">
          <p class="text-sm text-emerald-600">Status Kesehatan</p>
          <p class="text-xl font-bold" :class="statusConfig.class">
            {{ statusConfig.label }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Button } from 'primevue'
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const props = defineProps({
  health: Object,
})

const goBack = () => {
  router.push({
    name: 'sheep-detail',
    params: {
      kode_product: props.health.product.kode_product,
    },
  })
}

const formatStatus = (status) => {
  if (!status) return '-'

  return status
    .split(' ')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

const statusConfig = computed(() => {
  const status = props.health?.status_kesehatan?.toLowerCase()

  if (status === 'sehat' || status === 'vaksin') {
    return {
      label: formatStatus(status),
      class: 'text-emerald-700',
    }
  }

  if (status === 'penyembuhan') {
    return {
      label: formatStatus(status),
      class: 'text-blue-700',
    }
  }

  if (status === 'sakit berat' || status === 'sakit ringan') {
    return {
      label: formatStatus(status),
      class: 'text-red-700',
    }
  }

  return {
    label: formatStatus(status),
    class: 'text-gray-700',
  }
})

const images = computed(() => {
  if (!props.health) return []
  return [props.health.photo1, props.health.photo2, props.health.photo3].filter(Boolean)
})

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
</script>
