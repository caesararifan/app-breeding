<template>
  <div class="bg-white rounded-2xl p-6 shadow">
    <h4 class="text-xl font-bold mb-4">Riwayat Penanganan</h4>

    <div v-if="!sortedPenanganan.length" class="text-gray-500">Belum ada penanganan</div>

    <div v-else class="space-y-4">
      <div v-for="item in sortedPenanganan" :key="item.id_penanganan" class="border rounded-xl p-4">
        <p class="text-sm text-gray-500">
          {{ formatDate(item.tanggal_penanganan) }}
        </p>

        <p class="font-semibold text-gray-900">
          {{ item.judul_penanganan }}
        </p>

        <p class="text-sm text-gray-600">
          {{ item.catatan_penanganan }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  penanganan: {
    type: Array,
    default: () => [],
  },
})

const sortedPenanganan = computed(() => {
  return [...props.penanganan].sort(
    (a, b) => new Date(b.tanggal_penanganan) - new Date(a.tanggal_penanganan),
  )
})

const formatDate = (date) =>
  new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date))
</script>
