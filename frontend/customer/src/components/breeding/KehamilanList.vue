<template>
  <div class="bg-white rounded-2xl p-6 shadow border border-gray-100">
    <h3 class="text-lg font-bold text-gray-900 mb-4">Riwayat Kehamilan</h3>

    <!-- EMPTY -->
    <div v-if="!pregnancies.length" class="text-center py-6 text-gray-500">
      🐑 Belum ada data pemeriksaan kehamilan
    </div>

    <!-- LIST -->
    <div v-else class="space-y-4">
      <div v-for="(item, index) in pregnancies" :key="index" class="relative pl-6">
        <span class="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-emerald-500"></span>

        <div class="bg-gray-50 rounded-xl p-4">
          <div class="flex justify-between mb-1">
            <p class="text-sm text-gray-600">
              {{ item.check_date }}
            </p>
            <span
              class="text-xs px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 font-semibold"
            >
              {{ item.status }}
            </span>
          </div>

          <p class="text-sm text-gray-700">
            {{ item.notes || 'Tidak ada catatan' }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  pregnancies: {
    type: Array,
    default: () => [],
  },
})
</script>
