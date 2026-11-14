<template>
  <div class="bg-white rounded-2xl p-6 shadow border border-gray-100 space-y-6">
    <!-- HEADER -->
    <div class="flex items-center gap-3">
      <div class="bg-emerald-50 p-3 rounded-xl">
        <TrendingUp class="w-6 h-6 text-emerald-600" />
      </div>
      <h3 class="text-xl font-bold text-gray-900">Perkembangan Bobot</h3>
    </div>

    <!-- CHART -->
    <Chart type="line" :data="chartData" :options="chartOptions" />

    <!-- TABLE -->
    <DataTable :value="sortedForTable" paginator :rows="5" responsiveLayout="scroll" class="mt-4">
      <Column field="tanggal" header="Tanggal">
        <template #body="{ data }">
          {{ formatDate(data.tanggal) }}
        </template>
      </Column>

      <Column header="Kode Produk">
        <template #body>
          {{ kodeProduct }}
        </template>
      </Column>

      <Column field="bobot" header="Bobot (Kg)">
        <template #body="{ data }">
          <span class="font-semibold text-emerald-600"> {{ data.bobot }} Kg </span>
        </template>
      </Column>
    </DataTable>
  </div>
</template>

<script setup>
import { TrendingUp } from 'lucide-vue-next'
import Chart from 'primevue/chart'
import Column from 'primevue/column'
import DataTable from 'primevue/datatable'
import { computed } from 'vue'

const props = defineProps({
  timbangan: {
    type: Array,
    required: true,
  },
  kodeProduct: {
    type: String,
    required: true,
  },
})

/* =========================
   SORTING LOGIC
========================= */

// TABLE → terbaru di atas
const sortedForTable = computed(() =>
  [...props.timbangan].sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal)),
)

// CHART → kronologis
const sortedForChart = computed(() =>
  [...props.timbangan].sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal)),
)

/* =========================
   CHART DATA
========================= */

const chartData = computed(() => ({
  labels: sortedForChart.value.map((i) => formatDate(i.tanggal)),
  datasets: [
    {
      label: 'Bobot (Kg)',
      data: sortedForChart.value.map((i) => i.bobot),
      fill: false,
      tension: 1.0,
      borderColor: '#10b981',
    },
  ],
}))

const chartOptions = {
  plugins: {
    legend: {
      labels: {
        color: '#374151',
      },
    },
  },
  scales: {
    x: {
      ticks: { color: '#6b7280' },
      grid: { display: false },
    },
    y: {
      ticks: { color: '#6b7280' },
      grid: { color: '#e5e7eb' },
    },
  },
}

const formatDate = (date) =>
  new Intl.DateTimeFormat('id-ID', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date))
</script>
