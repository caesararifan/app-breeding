<!-- src/components/sheep/BreedingInfo.vue -->
<template>
  <div class="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
    <div class="flex items-center gap-3 mb-4">
      <div class="bg-purple-50 p-3 rounded-xl">
        <Activity class="w-6 h-6 text-purple-500" />
      </div>
      <h4 class="text-xl font-bold text-gray-900">Informasi Breeding</h4>
    </div>

    <div
      class="grid grid-cols-2 gap-4 mb-6 cursor-pointer"
      v-if="latestBreed"
      @click="goToDetail(latestBreed.kode_breeding)"
    >
      <div class="bg-emerald-50 rounded-xl p-4">
        <p class="text-emerald-600 text-sm mb-1">Kode Breeding</p>
        <p class="text-3xl font-bold text-emerald-700">{{ latestBreed.kode_breeding }}</p>
      </div>

      <div class="bg-purple-50 rounded-xl p-4">
        <p class="text-purple-600 text-sm mb-1">Status Breeding</p>
        <p class="text-2xl lg:text-3xl font-bold text-purple-700">{{ latestBreed.status }}</p>
      </div>

      <div v-if="latestBreed.tanggal_perkiraan_lahir" class="bg-pink-50 rounded-xl p-4">
        <p class="text-pink-600 text-sm mb-1">Perkiraan Lahir</p>
        <p class="font-bold text-pink-700">
          {{ latestBreed.tanggal_perkiraan_lahir || 'Data tidak tersedia' }}
        </p>
      </div>

      <div v-if="latestBreed.notes" class="bg-orange-50 rounded-xl p-4">
        <p class="text-orange-600 text-sm mb-1">Catatan Breeding</p>
        <p class="text-lg lg:text-xl font-bold text-orange-700">
          {{ latestBreed.notes || 'Data tidak tersedia' }}
        </p>
      </div>
    </div>

    <div v-if="historyBreed.length">
      <button @click="open = !open" class="text-emerald-600 font-semibold text-sm hover:underline">
        {{ open ? 'Tutup Riwayat Breeding' : 'Lihat Riwayat Breeding' }}
      </button>

      <transition name="fade">
        <div v-if="open" class="mt-4 space-y-3">
          <div
            v-for="item in historyBreed"
            :key="item.id_breeding"
            class="border rounded-xl p-4 bg-gray-50 cursor-pointer"
            @click="goToDetail(item.kode_breeding)"
          >
            <div class="flex justify-between items-center mb-1">
              <p class="text-sm text-gray-500">
                {{ item.status }}
              </p>
              <span
                class="text-xs px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 font-semibold"
              >
                {{ item.tanggal_perkiraan_lahir }}
              </span>
            </div>

            <p class="text-sm text-gray-400 mb-1">Kode: {{ item.kode_breeding }}</p>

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
import { Activity } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'

const open = ref(false)
const router = useRouter()

const props = defineProps({
  breeding: {
    type: Array,
    required: true,
  },
})

const sortedBreed = computed(() => {
  return [...props.breeding].sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
})

const latestBreed = computed(() => sortedBreed.value[0] || null)
const historyBreed = computed(() => sortedBreed.value.slice(1))

const goToDetail = (kode) => {
  router.push(`/breed/${kode}`)
}
</script>
