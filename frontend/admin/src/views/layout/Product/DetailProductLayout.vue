<script setup>
import { useProductStore } from '@/service/stores/productStorage';
import { TrendingUp } from 'lucide-vue-next';
import Carousel from 'primevue/carousel';
import Chart from 'primevue/chart';
import Column from 'primevue/column';
import DataTable from 'primevue/datatable';
import { useToast } from 'primevue/usetoast';
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const productStore = useProductStore();
const toast = useToast();

const dataProduct = ref(null);
const timbangan = ref([]);

/* =========================
   FETCH DATA
========================= */

const getDetailProduct = async () => {
    try {
        const kode = route.params.kode_product;
        const response = await productStore.getProductById(kode);

        dataProduct.value = response.data;
        timbangan.value = response.data.timbangan || [];
        console.log(response.data);
    } catch {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Gagal memuat data domba',
            life: 3000
        });
    }
};

/* =========================
   SORTING
========================= */

const sortedForTable = computed(() => [...timbangan.value].sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal)));
const sortedForChart = computed(() => [...timbangan.value].sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal)));
const photos = computed(() => [dataProduct.value?.photo1, dataProduct.value?.photo2, dataProduct.value?.photo3].filter(Boolean));

/* =========================
   CHART
========================= */

const chartData = computed(() => ({
    labels: sortedForChart.value.map((i) => formatDate(i.tanggal)),
    datasets: [
        {
            label: 'Bobot (Kg)',
            data: sortedForChart.value.map((i) => i.bobot),
            fill: false,
            tension: 0.4,
            borderColor: '#10b981'
        }
    ]
}));

const chartOptions = {
    plugins: {
        legend: {
            labels: { color: '#374151' }
        }
    }
};

// Helper Tanggal
const formatDate = (date) =>
    new Date(date).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

// Helper Gender
const formatGender = (gender) => {
    if (!gender) return '-';

    const g = gender.toLowerCase();

    if (g === 'female') return 'Betina';
    if (g === 'male') return 'Pejantan';

    return gender;
};

//filterisasi detail
const isAnakan = computed(() => {
    const kode = dataProduct.value?.kode_product || '';
    return kode.startsWith('AQ');
});

const ownerInfo = computed(() => {
    const investor = dataProduct.value?.investor;
    if (!investor) return null;

    return {
        nama: investor.nama_users,
        kode: investor.kode_unik
    };
});

const getStatusBadgeClass = (status) => ({ Proses: 'Proses', Gagal: 'Gagal', Berhasil: 'Berhasil' })[status] || '-';

onMounted(getDetailProduct);
</script>

<template>
    <div v-if="dataProduct" class="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 p-6">
        <!-- HEADER -->
        <div class="mb-8">
            <div class="flex justify-between items-start flex-wrap gap-4">
                <div>
                    <h1 class="text-5xl font-black text-slate-900 mb-2">Detail Domba</h1>
                    <p class="text-slate-500 text-base font-medium">{{ dataProduct.kode_product }}</p>
                </div>
            </div>
        </div>

        <!-- MAIN CONTENT: 2 COLUMN LAYOUr -->
        <div class="grid mb-8">
            <!-- LEFT: FOTO DOMBA -->
            <div class="col-12 lg:col-1 lg:mr-3 space-y-5 mb-5 lg:mb-0">
                <div class="bg-white border rounded-xl shadow-sm overflow-hidden">
                    <div class="px-5 py-4 border-b">
                        <h3 class="font-semibold text-slate-800">Foto Domba</h3>
                    </div>

                    <div class="p-5">
                        <Carousel v-if="photos.length" :value="photos" :numVisible="1" :numScroll="1" circular :autoplayInterval="4000" class="max-w-full">
                            <template #item="{ data }">
                                <div class="flex justify-center">
                                    <img :src="data" class="w-full max-w-full object-contain rounded-md max-h-[360px] sm:max-h-[420px] md:max-h-[480px] lg:max-h-[520px]" />
                                </div>
                            </template>
                        </Carousel>

                        <div v-else class="flex justify-center text-slate-400 text-sm">Tidak ada Foto Domba</div>
                    </div>
                </div>
            </div>

            <!-- RIGHT: DATA INFORMASI -->
            <div class="col-12 lg:col-1 space-y-5 mt-0 lg:mt-5">
                <!-- DATA CARD -->
                <div class="bg-white border rounded-xl shadow-sm">
                    <div class="px-5 py-4 border-b">
                        <h3 class="font-semibold text-slate-800">Detail Domba</h3>
                    </div>

                    <div class="p-5 space-y-3 text-sm">
                        <div class="flex justify-between">
                            <span class="text-slate-500">Kode Domba</span>
                            <span class="font-medium">{{ dataProduct.kode_product }}</span>
                        </div>

                        <div class="flex justify-between">
                            <span class="text-slate-500">Jenis Domba</span>
                            <span class="font-medium">{{ dataProduct.jenis_product }}</span>
                        </div>

                        <div class="flex justify-between">
                            <span class="text-slate-500">Type Domba</span>
                            <span class="font-semibold text-green-600">
                                {{ dataProduct.type_product }}
                            </span>
                        </div>

                        <div class="flex justify-between">
                            <span class="text-slate-500">Status</span>
                            <span class="font-semibold text-green-600">
                                {{ dataProduct.status }}
                            </span>
                        </div>

                        <div class="flex justify-between">
                            <span class="text-slate-500">Jenis Kelamin</span>
                            <span class="font-medium">{{ formatGender(dataProduct.gender) }}</span>
                        </div>

                        <div class="flex justify-between">
                            <span class="text-slate-500">Tanggal Lahir</span>
                            <span class="font-medium">{{ formatDate(dataProduct.birth_date) }}</span>
                        </div>
                    </div>
                </div>

                <!-- DATA PEMILIK -->
                <div v-if="isAnakan" class="bg-white border rounded-xl shadow-sm mt-5">
                    <div class="px-5 py-4 border-b">
                        <h3 class="font-semibold text-slate-800">Data Pemilik</h3>
                    </div>

                    <div v-if="ownerInfo" class="p-5 space-y-3 text-sm">
                        <div class="flex justify-between">
                            <span class="text-slate-500">Kode Investor</span>
                            <span class="font-semibold text-blue-600">
                                {{ ownerInfo.kode }}
                            </span>
                        </div>

                        <div class="flex justify-between">
                            <span class="text-slate-500">Nama Pemilik</span>
                            <span class="font-medium">
                                {{ ownerInfo.nama }}
                            </span>
                        </div>
                    </div>

                    <div v-else class="p-5 text-sm text-slate-400 text-center">Domba ini belum memiliki investor</div>
                </div>
            </div>
        </div>

        <!-- STATISTIK SECTION -->
        <div class="mb-8">
            <h2 class="text-2xl font-bold text-slate-900 mb-5">Statistik Breeding</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-500">
                    <div class="flex items-center gap-4">
                        <div class="bg-blue-100 rounded-xl p-4">
                            <i class="pi pi-sitemap text-3xl text-blue-600"></i>
                        </div>
                        <div>
                            <p class="text-slate-600 text-sm font-medium mb-1">Kode Pejantan</p>
                            <p class="text-4xl font-black text-blue-600">{{ dataProduct?.breeding_as_female[0]?.male?.kode_product ?? '-' }}</p>
                        </div>
                    </div>
                </div>

                <div class="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-green-500">
                    <div class="flex items-center gap-4">
                        <div class="bg-green-100 rounded-xl p-4">
                            <i class="pi pi-check-circle text-3xl text-green-600"></i>
                        </div>
                        <div>
                            <p class="text-slate-600 text-sm font-medium mb-1">Kode Betina</p>
                            <p class="text-4xl font-black text-blue-600">{{ dataProduct?.breeding_as_female[0]?.female?.kode_product ?? '-' }}</p>
                        </div>
                    </div>
                </div>

                <div class="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-purple-500">
                    <div class="flex items-center gap-4">
                        <div class="bg-purple-100 rounded-xl p-4">
                            <i class="pi pi-chart-line text-3xl text-purple-600"></i>
                        </div>
                        <div>
                            <p class="text-slate-600 text-sm font-medium mb-1">Tanggal PKB</p>
                            <p class="text-2xl font-black text-purple-600">{{ formatDate(dataProduct?.breeding_as_female[0]?.tanggal_pkb ?? '-') }}</p>
                        </div>
                    </div>
                </div>

                <div class="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-red-500">
                    <div class="flex items-center gap-4">
                        <div class="bg-red-100 rounded-xl p-4">
                            <i class="pi pi-chart-line text-3xl text-red-600"></i>
                        </div>
                        <div>
                            <p class="text-slate-600 text-sm font-medium mb-1">Status</p>
                            <p class="text-2xl font-black text-red-600">{{ getStatusBadgeClass(dataProduct?.breeding_as_female[0]?.status ?? '-') }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Statistik Perkembangan Domba -->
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
                        {{ dataProduct.kode_product }}
                    </template>
                </Column>

                <Column field="bobot" header="Bobot (Kg)">
                    <template #body="{ data }">
                        <span class="font-semibold text-emerald-600"> {{ data.bobot }} Kg </span>
                    </template>
                </Column>
            </DataTable>
        </div>
    </div>

    <div v-else class="flex justify-center items-center min-h-screen bg-linear-to-br from-slate-50 to-slate-100">
        <ProgressSpinner />
    </div>
</template>

<style scoped>
.bukti-container {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 500px;
}

.bukti-image {
    width: 100%;
    height: 500px;
    object-fit: contain;
}

.bukti-placeholder {
    width: 100%;
    height: 500px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-color: #f9fafb;
}

:deep(.p-tag) {
    font-size: 13px !important;
    padding: 0.6rem 1rem !important;
    font-weight: 600;
}

@media (max-width: 1024px) {
    .bukti-image,
    .bukti-placeholder {
        height: 400px;
    }
}

@media (max-width: 640px) {
    .bukti-image,
    .bukti-placeholder {
        height: 300px;
    }
}
</style>
