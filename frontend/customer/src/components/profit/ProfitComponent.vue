<template>
  <div class="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
    <!-- Header -->
    <div class="flex items-center gap-3 mb-6">
      <div class="bg-emerald-50 p-3 rounded-xl">
        <TrendingUp class="w-6 h-6 text-emerald-600" />
      </div>
      <h4 class="text-xl font-bold text-gray-900">Ringkasan Profit</h4>
    </div>

    <!-- Main Profit -->
    <div class="rounded-xl p-6 text-center mb-6" :class="isSold ? 'bg-emerald-50' : 'bg-gray-100'">
      <p class="text-sm mb-1" :class="isSold ? 'text-emerald-700' : 'text-gray-500'">
        {{ isSold ? 'Pendapatan Mitra' : 'Estimasi Profit (Belum Terjual)' }}
      </p>

      <p class="text-3xl font-bold" :class="isSold ? 'text-emerald-800' : 'text-gray-400'">
        {{ displayCustomerShare }}
      </p>

      <span
        v-if="!isSold"
        class="inline-block mt-2 text-xs px-3 py-1 rounded-full bg-gray-200 text-gray-600"
      >
        Profit akan terealisasi setelah domba terjual
      </span>
    </div>

    <!-- Detail -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="bg-gray-50 rounded-xl p-4">
        <div class="flex items-center gap-2 mb-1">
          <Wallet class="w-4 h-4 text-gray-500" />
          <p class="text-sm text-gray-500">Harga Beli</p>
        </div>
        <p class="font-bold" :class="isSold ? 'text-gray-900' : 'text-gray-400'">
          <span v-if="isSold">
            {{ formatRupiah(finance.harga_beli) }}
          </span>
          <span v-else> Belum Terjual </span>
        </p>
      </div>

      <div class="bg-gray-50 rounded-xl p-4">
        <div class="flex items-center gap-2 mb-1">
          <Tag class="w-4 h-4 text-gray-500" />
          <p class="text-sm text-gray-500">Harga Jual</p>
        </div>
        <p class="font-bold" :class="isSold ? 'text-gray-900' : 'text-gray-400'">
          <span v-if="isSold">
            {{ formatRupiah(finance.harga_jual) }}
          </span>
          <span v-else> Belum Terjual </span>
        </p>
      </div>

      <div class="bg-gray-50 rounded-xl p-4">
        <div class="flex items-center gap-2 mb-1">
          <Percent class="w-4 h-4 text-gray-500" />
          <p class="text-sm text-gray-500">Fee Marketing</p>
        </div>
        <p class="font-bold" :class="isSold ? 'text-red-600' : 'text-gray-400'">
          <span v-if="isSold"> - {{ formatRupiah(finance.fee_marketing) }} </span>
          <span v-else> Belum Terjual </span>
        </p>
      </div>

      <div class="bg-gray-50 rounded-xl p-4">
        <div class="flex items-center gap-2 mb-1">
          <Users class="w-4 h-4 text-gray-500" />
          <p class="text-sm text-gray-500">Profit Bersih</p>
        </div>
        <p class="font-bold" :class="isSold ? 'text-blue-600' : 'text-gray-400'">
          <span v-if="isSold">
            {{ formatRupiah(finance.profit_bersih) }}
          </span>
          <span v-else> Belum Terjual </span>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Percent, Tag, TrendingUp, Users, Wallet } from 'lucide-vue-next'
import { computed } from 'vue'

const props = defineProps({
  finance: {
    type: Object,
    required: true,
  },
  status: {
    type: String,
    required: true,
  },
})

const isSold = computed(() => props.status === 'Terjual')
const displayCustomerShare = computed(() => {
  return isSold.value ? formatRupiah(props.finance.customer_share) : 'Belum terjual'
})

const formatRupiah = (value) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(value)
</script>
