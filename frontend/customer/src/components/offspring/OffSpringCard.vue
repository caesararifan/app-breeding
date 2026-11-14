<!-- src/components/sheep/OffspringCard.vue -->
<template>
  <div
    class="bg-linear-to-r from-pink-50 to-purple-50 rounded-2xl p-4 border border-pink-100 hover:shadow-lg transition-all cursor-pointer group"
  >
    <div class="flex gap-4">
      <img
        :src="offspring.photo1"
        :alt="offspring.nama_product"
        class="w-20 h-20 rounded-xl object-cover border-2 border-white"
      />

      <div class="flex-1">
        <h6 class="font-bold text-gray-900 mb-1 group-hover:text-purple-600 transition-colors">
          {{ offspring.kode_product }}
        </h6>

        <div class="flex flex-wrap gap-2 mb-2">
          <span class="bg-white text-purple-600 text-xs px-2 py-1 rounded-full font-medium">
            {{ offspring.gender }}
          </span>
          <span :class="getStatusClass(offspring.status)">
            {{ offspring.status }}
          </span>
        </div>

        <div class="grid grid-cols-3 gap-2 text-xs">
          <div>
            <p class="text-gray-500">Lahir</p>
            <p class="font-bold text-gray-700">{{ offspring.birth_date }}</p>
          </div>
          <div>
            <p class="text-gray-500">Berat</p>
            <p class="font-bold text-gray-700">{{ offspring.bobot }} kg</p>
          </div>
          <div>
            <p class="text-gray-500">Nilai</p>
            <p class="font-bold text-emerald-600">
              Rp {{ Number(offspring.harga_jual).toLocaleString('id-ID') }}
            </p>
          </div>
        </div>
      </div>

      <ChevronRight class="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition-colors" />
    </div>
  </div>
</template>

<script setup>
import { ChevronRight } from 'lucide-vue-next'

defineProps({
  offspring: {
    type: Object,
    required: true,
  },
})

const getStatusClass = (status) => {
  const baseClass = 'text-xs px-2 py-1 rounded-full font-medium '
  if (status === 'Sehat') return baseClass + 'bg-green-100 text-green-700'
  return baseClass + 'bg-yellow-100 text-yellow-700'
}
</script>
