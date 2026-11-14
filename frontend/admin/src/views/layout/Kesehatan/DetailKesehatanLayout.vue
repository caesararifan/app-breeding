<script setup>
import { useKesehatanStore } from '@/service/stores/kesehatanStorage';
import { useToast } from 'primevue';
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const toast = useToast();
const kesehatanStore = useKesehatanStore();
const dataKesehatan = ref(null);
const photos = computed(() => [dataKesehatan.value?.photo1, dataKesehatan.value?.photo2, dataKesehatan.value?.photo3].filter(Boolean));

const getDetailKesehatan = async () => {
    try {
        const kode = route.params.kode_kesehatan;
        const response = await kesehatanStore.getHealthById(kode);

        dataKesehatan.value = response.data.data;
        console.log(dataKesehatan.value);
    } catch (error) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Gagal memuat data penanganan',
            life: 3000
        });
    }
};

const formatDate = (date) =>
    new Date(date).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

onMounted(getDetailKesehatan);
</script>
<template>
    <div v-if="dataKesehatan" class="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 p-6">
        <!-- HEADER -->
        <div class="mb-8">
            <div class="flex justify-between items-start flex-wrap gap-4">
                <div>
                    <h1 class="text-5xl font-black text-slate-900 mb-2">Detail Penanganan</h1>
                    <p class="text-slate-500 text-base font-medium">{{ dataKesehatan.kode_kesehatan }}</p>
                </div>
            </div>
        </div>

        <!-- MAIN CONTENT: 2 COLUMN LAYOUT -->
        <div class="grid mb-8">
            <div class="col-12 lg:col-1 lg:mr-3 space-y-5 mb-5 lg:mb-0">
                <div class="bg-white border rounded-xl shadow-sm overflow-hidden">
                    <div class="px-5 py-4 border-b">
                        <h3 class="font-semibold text-slate-800">Foto Penanganan</h3>
                    </div>

                    <div class="p-5">
                        <Carousel v-if="photos.length" :value="photos" :numVisible="1" :numScroll="1" circular :autoplayInterval="4000" class="max-w-full">
                            <template #item="{ data }">
                                <div class="flex justify-center">
                                    <img :src="data" class="w-full max-w-full object-contain rounded-md max-h-[360px] sm:max-h-[420px] md:max-h-[480px] lg:max-h-[520px]" />
                                </div>
                            </template>
                        </Carousel>

                        <div v-else class="flex justify-center text-slate-400 text-sm">Tidak ada Foto Penanganan</div>
                    </div>
                </div>
            </div>

            <!-- RIGHT: DATA INFORMASI -->
            <div class="col-12 lg:col-2 space-y-5">
                <!-- DATA CARD: DETAIL PENANGANAN -->
                <div class="bg-white border rounded-xl shadow-sm">
                    <div class="px-5 py-4 border-b">
                        <h3 class="font-semibold text-slate-800">Detail Penanganan</h3>
                    </div>

                    <div class="p-5 space-y-3 text-sm">
                        <div class="flex justify-between">
                            <span class="text-slate-500">Kode Penanganan</span>
                            <span class="font-medium">{{ dataKesehatan.kode_kesehatan }}</span>
                        </div>

                        <div class="flex justify-between">
                            <span class="text-slate-500">Judul Penanganan</span>
                            <span class="font-medium text-green-600">{{ dataKesehatan.diagnosa }}</span>
                        </div>

                        <div class="flex justify-between">
                            <span class="text-slate-500">Keterangan Penanganan</span>
                            <span class="font-semibold text-green-600">
                                {{ dataKesehatan.notes }}
                            </span>
                        </div>

                        <div class="flex justify-between">
                            <span class="text-slate-500">Tanggal Penanganan</span>
                            <span class="font-medium">
                                {{ formatDate(dataKesehatan.check_date) }}
                            </span>
                        </div>
                    </div>
                </div>

                <!-- DATA CARD: DATA SAPI / DOMBA -->
                <div v-if="dataKesehatan.product" class="bg-white border rounded-xl shadow-sm">
                    <div class="px-5 py-4 border-b">
                        <h3 class="font-semibold text-slate-800">Data Sapi / Domba</h3>
                    </div>

                    <div class="p-5 space-y-3 text-sm">
                        <div class="flex justify-between">
                            <span class="text-slate-500">Kode Product</span>
                            <span class="font-medium">
                                {{ dataKesehatan.product.kode_product }}
                            </span>
                        </div>

                        <div class="flex justify-between">
                            <span class="text-slate-500">Kategori</span>
                            <span class="font-medium text-indigo-600">
                                {{ dataKesehatan.product.type_product }}
                            </span>
                        </div>

                        <div class="flex justify-between">
                            <span class="text-slate-500">Status</span>
                            <span class="font-semibold" :class="dataKesehatan.product.status === 'Hidup' ? 'text-green-600' : 'text-red-600'">
                                {{ dataKesehatan.product.status }}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- LIST PENANGANAN -->
        <div v-if="dataKesehatan.penanganan?.length" class="mt-10">
            <h2 class="text-3xl font-bold text-slate-800 mb-6">Riwayat Penanganan</h2>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div v-for="penanganan in dataKesehatan.penanganan" :key="penanganan.id_penanganan" class="bg-white border rounded-xl shadow-sm">
                    <!-- HEADER CARD -->
                    <div class="px-5 py-4 border-b flex justify-between items-center">
                        <div>
                            <p class="text-xs text-slate-500">Kode Penanganan</p>
                            <p class="font-semibold text-slate-800">
                                {{ penanganan.kode_penanganan }}
                            </p>
                        </div>

                        <span class="text-xs text-slate-500">
                            {{ formatDate(penanganan.tanggal_penanganan) }}
                        </span>
                    </div>

                    <!-- BODY -->
                    <div class="p-5 space-y-4 text-sm">
                        <div>
                            <p class="text-slate-500">Judul Penanganan</p>
                            <p class="font-semibold text-green-600">
                                {{ penanganan.judul_penanganan }}
                            </p>
                        </div>

                        <div>
                            <p class="text-slate-500">Catatan</p>
                            <p class="font-medium text-slate-700">
                                {{ penanganan.catatan_penanganan }}
                            </p>
                        </div>

                        <!-- OBAT -->
                        <div v-if="penanganan.items?.length" class="pt-3 border-t">
                            <p class="text-slate-500 mb-2">Obat Digunakan</p>

                            <div v-for="item in penanganan.items" :key="item.id_item_penanganan" class="flex justify-between bg-slate-50 rounded-lg px-3 py-2 mb-2">
                                <div>
                                    <p class="font-medium text-slate-800">
                                        {{ item.obat?.nama_obat }}
                                    </p>
                                    <p class="text-xs text-slate-500">{{ item.obat?.kode_obat }} • {{ item.obat?.type_obat }}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
