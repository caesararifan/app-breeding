<template>
  <div class="bg-white rounded-2xl p-6 shadow border border-gray-100">
    <h3 class="text-lg font-bold text-gray-900 mb-4">Data Kelahiran</h3>

    <!-- EMPTY -->
    <div v-if="!birth.length" class="text-center py-6 text-gray-500">
      🐣 Belum ada data kelahiran
    </div>

    <!-- DATA -->
    <div v-else>
      <div class="grid grid-cols-2 gap-4 mb-4">
        <div class="bg-gray-50 rounded-xl p-4">
          <p class="text-xs text-gray-500 mb-1">Tanggal Lahir</p>
          <p class="font-bold text-gray-900">
            {{ birth[0].birth_date }}
          </p>
        </div>

        <div class="bg-gray-50 rounded-xl p-4">
          <p class="text-xs text-gray-500 mb-1">Jumlah Anakan</p>
          <p class="text-3xl font-bold text-emerald-600">
            {{ birth[0].offspring_count }}
          </p>
        </div>

        <div class="bg-gray-50 rounded-xl p-4 col-span-2">
          <p class="text-xs text-gray-500 mb-1">Catatan</p>
          <p class="text-gray-700">
            {{ birth[0].notes || 'Tidak ada catatan' }}
          </p>
        </div>
      </div>

      <!-- FOTO -->
      <div v-if="birth[0].photos" class="flex gap-3 overflow-x-auto">
        <img :src="birth[0].photos" class="h-28 w-40 rounded-xl object-cover border shrink-0" />
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  birth: {
    type: Array,
    default: () => [],
  },
})
</script>
