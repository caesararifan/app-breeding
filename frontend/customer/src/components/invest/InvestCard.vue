<template>
  <div
    class="bg-white rounded-2xl p-5 shadow-md border border-gray-100 hover:shadow-lg transition-all"
  >
    <div class="flex flex-col gap-4">
      <RouterLink :to="`/invest/${invest.kode_investasi}`" class="block">
        <!-- Header -->
        <div class="flex justify-between items-start gap-4">
          <div>
            <p class="text-gray-500 text-sm">Kode Investasi</p>
            <h4 class="font-bold text-lg text-gray-900">
              {{ invest.kode_investasi }}
            </h4>
          </div>
          <div :class="statusClass">
            {{ invest.status }}
          </div>
        </div>

        <!-- Deskripsi -->
        <div class="pt-3">
          <p class="text-gray-500 text-sm mb-1">Deskripsi</p>
          <p class="text-gray-900 font-medium">{{ invest.description }}</p>
        </div>

        <!-- Detail Investasi -->
        <div class="grid grid-cols-2 gap-4 pt-3">
          <div>
            <p class="text-gray-500 text-sm">Jumlah Investasi</p>
            <p class="font-bold text-gray-900 text-lg">
              {{ formatRupiah(invest.jumlah_inves) }}
            </p>
            <p class="text-xs text-gray-400">
              {{ invest.jumlah_inves_terbilang }}
            </p>
          </div>
          <div>
            <p class="text-gray-500 text-sm">Metode Pembayaran</p>
            <p class="font-bold text-gray-900">
              {{ invest.metode_pembayaran }}
            </p>
          </div>
        </div>

        <!-- Tanggal -->
        <div class="grid grid-cols-2 gap-4 pt-3 text-sm">
          <div>
            <p class="text-gray-500">Tanggal Investasi</p>
            <p class="font-semibold text-amber-900">
              {{ formatDate(invest.tanggal_investasi) }}
            </p>
          </div>
          <div>
            <p class="text-gray-500">Diproses</p>
            <p class="font-semibold text-amber-900">
              {{ formatDate(invest.created_at) }}
            </p>
          </div>
        </div>
      </RouterLink>

      <!-- Accordion Bukti Pembayaran -->
      <div class="border-t pt-3">
        <button
          @click.stop.prevent="toggleBukti"
          class="flex items-center justify-between w-full text-sm font-medium text-amber-600 hover:text-amber-800"
        >
          <span>Lihat Bukti Pembayaran</span>
          <ChevronDown class="w-4 h-4 transition-transform" :class="{ 'rotate-180': showBukti }" />
        </button>

        <transition name="accordion">
          <div v-if="showBukti" class="mt-3 flex justify-center" @click.stop>
            <Image
              :src="invest.bukti_pembayaran"
              alt="Bukti Pembayaran"
              preview
              imageClass="max-h-40 rounded-lg border"
              class="w-fit"
            />
          </div>
        </transition>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ChevronDown } from 'lucide-vue-next'
import Image from 'primevue/image'
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  invest: {
    type: Object,
    required: true,
  },
})

const showBukti = ref(false)

const toggleBukti = () => {
  showBukti.value = !showBukti.value
}

const formatRupiah = (value) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(value)

const formatDate = (date) =>
  new Date(date).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

const statusClass = computed(() => {
  switch (props.invest.status) {
    case 'Diterima':
      return 'text-md px-3 py-1 rounded-full bg-amber-100 text-amber-700 font-bold '
    case 'Ditolak':
      return 'text-2xl px-3 py-1 rounded-full bg-red-100 text-red-700'
  }
})
</script>
<style scoped>
.accordion-enter-active,
.accordion-leave-active {
  transition: all 0.3s ease;
}

.accordion-enter-from,
.accordion-leave-to {
  opacity: 0;
  max-height: 0;
}
</style>
