<template>
  <div class="space-y-6">
    <!-- Skeleton Loading -->
    <InvestDetailSkeleton v-if="loading" />

    <!-- Actual Content -->
    <template v-else>
      <!-- BACK BUTTON -->
      <div class="flex items-center gap-3 mb-4">
        <RouterLink to="/" class="bg-white p-3 rounded-xl shadow hover:shadow-lg">
          <ArrowLeft class="w-5 h-5 text-gray-700" />
        </RouterLink>
        <h2 class="text-2xl font-bold text-gray-900">Detail Investasi</h2>
      </div>

      <!-- INVESTMENT SUMMARY -->
      <div class="bg-white rounded-3xl p-6 shadow border border-gray-100 space-y-6">
        <div class="flex justify-between items-start">
          <div>
            <p class="text-gray-500 text-sm">Kode Investasi</p>
            <h2 class="text-2xl font-bold text-gray-900">
              {{ investment.kode_investasi }}
            </h2>
          </div>

          <span :class="statusClass">
            {{ investment.status }}
          </span>
        </div>

        <!-- GRID INFO -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p class="text-gray-500 text-sm">Total Kemitraan</p>
            <p class="text-xl font-bold text-gray-900">
              {{ formatRupiah(investment.jumlah_inves) }}
            </p>
            <p class="text-xs text-gray-400">
              {{ investment.jumlah_inves_terbilang }}
            </p>
          </div>

          <div>
            <p class="text-gray-500 text-sm">Total Domba</p>
            <p class="text-xl font-bold text-gray-900">{{ sheepList.length }} Ekor</p>
          </div>

          <div>
            <p class="text-gray-500 text-sm">Proyeksi Keuntungan Anda</p>
            <p class="text-xl font-bold text-amber-600">
              {{ formatRupiah(investment?.finance?.total_proyeksi_keuntungan) }}
            </p>
          </div>
        </div>
      </div>

      <!-- SHEEP LIST -->
      <SheepList :sheep-data="sheepList" :loading="false" />
    </template>
  </div>
</template>

<script setup>
import SheepList from '@/components/dashboard/SheepList.vue'
import InvestDetailSkeleton from '@/components/skeleton/InvestDetailSkeleton.vue'
import { useInvestStore } from '@/stores/investStore'
import { ArrowLeft } from 'lucide-vue-next'
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const investStore = useInvestStore()

const investment = ref({})
const sheepList = ref([])
const loading = ref(true)

const formatRupiah = (value) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(value)

const statusClass = computed(() => {
  switch (investment.value.status) {
    case 'Diterima':
      return 'text-xs px-3 py-1 rounded-full bg-amber-100 text-amber-700'
    default:
      return 'text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-700'
  }
})

onMounted(async () => {
  loading.value = true
  try {
    const res = await investStore.getDetailInvestasi(route.params.kode_investasi)

    investment.value = res

    sheepList.value = res.products.map((p) => ({
      kode_product: p.kode_product,
      type_product: p.type_product,
      jenis_product: p.jenis_product,
      gender: p.gender,
      status: p.status,
      bobot: p.bobot,
      photo1: p.photo1,
      photo2: p.photo2,
      photo3: p.photo3,

      total_investasi: p.pivot?.jumlah_investasi ?? 0,
    }))
  } catch (error) {
    console.error('Error loading investment detail:', error)
  } finally {
    loading.value = false
  }
})
</script>
