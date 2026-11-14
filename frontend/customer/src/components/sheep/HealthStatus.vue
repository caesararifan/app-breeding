<template>
  <div class="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
    <!-- HEADER -->
    <div class="flex items-center gap-3 mb-6">
      <div class="bg-red-50 p-3 rounded-xl">
        <Heart class="w-6 h-6 text-red-500" />
      </div>
      <h4 class="text-xl font-bold text-gray-900">Status Kesehatan</h4>
    </div>

    <!-- ===== DATA TERBARU (HIGHLIGHT) ===== -->
    <div
      v-if="latestHealth"
      class="grid grid-cols-2 gap-4 mb-6 cursor-pointer"
      @click="goToDetail(latestHealth.kode_kesehatan)"
    >
      <div class="bg-gray-50 rounded-xl p-4">
        <p class="text-gray-500 text-sm mb-1">Pemeriksaan Terakhir</p>
        <p class="font-bold text-gray-900">{{ latestHealth.check_date }}</p>
      </div>

      <div class="bg-gray-50 rounded-xl p-4">
        <p class="text-gray-500 text-sm mb-1">Status</p>
        <p class="font-bold text-green-600">
          {{ latestHealth.status_kesehatan }}
        </p>
      </div>

      <div class="bg-gray-50 rounded-xl p-4 col-span-2">
        <p class="text-gray-500 text-sm mb-1">Diagnosa</p>
        <p class="font-bold text-gray-900 wrap-break-word whitespace-normal">
          {{ latestHealth.diagnosa }}
        </p>
      </div>

      <div class="bg-gray-50 rounded-xl p-4 col-span-2">
        <p class="text-gray-500 text-sm mb-1">Catatan</p>
        <p class="text-gray-600 text-sm wrap-break-word whitespace-normal line-clamp-3">
          {{ latestHealth.notes }}
        </p>
      </div>
    </div>

    <!-- ===== RIWAYAT KESEHATAN ===== -->
    <div v-if="historyHealth.length">
      <button @click="open = !open" class="text-emerald-600 font-semibold text-sm hover:underline">
        {{ open ? 'Tutup Riwayat Kesehatan' : 'Lihat Riwayat Kesehatan' }}
      </button>

      <transition name="fade">
        <div v-if="open" class="mt-4 space-y-3">
          <div
            v-for="item in historyHealth"
            :key="item.id_kesehatan"
            class="border rounded-xl p-4 bg-gray-50 cursor-pointer"
            @click="goToDetail(item.kode_kesehatan)"
          >
            <div class="flex justify-between items-center mb-1">
              <p class="text-sm text-gray-500">
                {{ formatDateID(latestHealth.check_date) }}
              </p>
              <span
                class="text-xs px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 font-semibold"
              >
                {{ item.status_kesehatan }}
              </span>
            </div>

            <p class="text-sm text-gray-400 mb-1">Kode: {{ item.kode_kesehatan }}</p>

            <p class="font-semibold text-gray-800">
              {{ item.diagnosa }}
            </p>

            <p class="text-sm text-gray-600 mt-1">
              {{ item.notes }}
            </p>
          </div>
        </div>
      </transition>
    </div>
  </div>
</template>

<script setup>
import { Heart } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'

const open = ref(false)
const router = useRouter()

const props = defineProps({
  health: {
    type: Array,
    required: true,
  },
})

const sortedHealth = computed(() => {
  return [...props.health].sort((a, b) => new Date(b.check_date) - new Date(a.check_date))
})

const formatDateID = (date) => {
  if (!date) return '-'
  return new Date(date).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

const latestHealth = computed(() => sortedHealth.value[0] || null)
const historyHealth = computed(() => sortedHealth.value.slice(1))

const goToDetail = (kode) => {
  router.push(`/health/${kode}`)
}
</script>
