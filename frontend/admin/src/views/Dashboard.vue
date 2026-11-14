<script setup>
import BestSellingWidget from '@/components/dashboard/BestSellingWidget.vue';
import RecentSalesWidget from '@/components/dashboard/RecentSalesWidget.vue';
import StatsWidget from '@/components/dashboard/StatsWidget.vue';
import { useProductStore } from '@/service/stores/productStorage';
import { useToast } from 'primevue';
import { onMounted, ref } from 'vue';

const productStore = useProductStore();
const recentSales = ref([]);
const bestSelling = ref([]);
const toast = useToast();
const loading = ref(false);
const getRecentSales = async () => {
    try {
        loading.value = true;
        recentSales.value = await productStore.getRecentSales();
    } catch (error) {
        toast.add({ severity: 'error', summary: 'Error', detail: 'Gagal mengambil data penjualan terbaru', life: 3000 });
    } finally {
        loading.value = false;
    }
};

const getBestSelling = async () => {
    try {
        loading.value = true;
        bestSelling.value = await productStore.getBestSelling();
    } catch (error) {
        toast.add({ severity: 'error', summary: 'Error', detail: 'Gagal mengambil data produk terlaris', life: 3000 });
    } finally {
        loading.value = false;
    }
};

onMounted(async () => {
    getRecentSales();
    getBestSelling();
});
</script>

<template>
    <div class="grid grid-cols-12 gap-8">
        <StatsWidget />

        <div class="col-span-12 xl:col-span-6">
            <DataTable v-if="loading" :value="Array(5)" :rows="5" responsiveLayout="scroll">
                <Column header="Kode Product" style="width: 35%">
                    <template #body>
                        <Skeleton width="80%" height="1.25rem" />
                    </template>
                </Column>

                <Column header="Type Product" style="width: 35%">
                    <template #body>
                        <Skeleton width="70%" height="1.25rem" />
                    </template>
                </Column>

                <Column header="Jumlah Inves" style="width: 35%">
                    <template #body>
                        <Skeleton width="60%" height="1.25rem" />
                    </template>
                </Column>
            </DataTable>
            <div v-else>
                <RecentSalesWidget :items="recentSales" />
            </div>
        </div>
        <div class="col-span-12 xl:col-span-6">
            <div class="card" v-if="loading">
                <div class="flex justify-between items-center mb-6">
                    <Skeleton width="18rem" height="1.5rem" />
                </div>

                <ul class="list-none p-0 m-0">
                    <li v-for="n in 4" :key="n" class="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                        <div>
                            <Skeleton width="10rem" height="1.25rem" class="mb-2" />
                            <Skeleton width="14rem" height="1rem" />
                        </div>

                        <div class="mt-2 md:mt-0 ml-0 md:ml-20 flex items-center">
                            <Skeleton width="10rem" height="8px" borderRadius="8px" />
                            <Skeleton width="3rem" height="1.25rem" class="ml-4" />
                        </div>
                    </li>
                </ul>
            </div>

            <div v-else>
                <BestSellingWidget :items="bestSelling" />
            </div>
        </div>
    </div>
</template>
