<template>
  <div class="bg-white rounded-2xl p-6 shadow border border-gray-100">
    <!-- HEADER -->
    <div class="flex items-center justify-between mb-6">
      <div class="flex items-center gap-3">
        <button
          @click="goBack"
          class="w-10 h-10 flex items-center justify-center rounded-xl border border-gray-200 bg-white hover:bg-gray-50 hover:shadow transition"
        >
          <i class="pi pi-arrow-left text-gray-700 text-sm" />
        </button>

        <div>
          <h2 class="text-xl font-bold text-gray-900">Breeding {{ breed.kode_breeding }}</h2>
          <p class="text-sm text-gray-500">Dibuat {{ formatDate(breed.created_at) }}</p>
        </div>
      </div>

      <span :class="statusClass" class="px-3 py-1 rounded-full text-sm font-semibold capitalize">
        {{ breed.status }}
      </span>
    </div>
    <!-- INFO GRID -->
    <div class="grid grid-cols-2 gap-4 mb-6">
      <div class="bg-gray-50 rounded-xl p-4">
        <p class="text-xs text-gray-500 mb-1">Perkiraan Lahir</p>
        <p class="font-bold text-gray-900">
          {{ breed.tanggal_pkb || '-' }}
        </p>
      </div>

      <div class="bg-gray-50 rounded-xl p-4">
        <p class="text-xs text-gray-500 mb-1">Status Breeding</p>
        <p class="font-bold text-gray-900">
          {{ breed.status }}
        </p>
      </div>

      <div class="bg-gray-50 rounded-xl p-4 col-span-2">
        <p class="text-xs text-gray-500 mb-1">Catatan</p>
        <p class="text-gray-700">
          {{ breed.notes || 'Tidak ada catatan' }}
        </p>
      </div>
    </div>

    <!-- PHOTOS -->
    <div v-if="photos.length" class="flex gap-3 overflow-x-auto">
      <img
        v-for="(photo, i) in photos"
        :key="i"
        :src="photo"
        class="h-28 w-40 rounded-xl object-cover shrink-0 border"
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const props = defineProps({
  breed: {
    type: Object,
    required: true,
  },
})

const goBack = () => {
  router.push({
    name: 'sheep-detail',
    params: {
      kode_product: props.breed.female.kode_product,
    },
  })
}

const photos = computed(() =>
  [props.breed.photo1, props.breed.photo2, props.breed.photo3].filter(Boolean),
)

const statusClass = computed(() => {
  switch (props.breed.status) {
    case 'completed':
      return 'bg-emerald-100 text-emerald-700'
    case 'failed':
      return 'bg-red-100 text-red-700'
    default:
      return 'bg-amber-100 text-amber-700'
  }
})

const formatDate = (date) => new Date(date).toLocaleDateString('id-ID')
</script>
