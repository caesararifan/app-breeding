<script setup>
import { useInvestStore } from '@/service/stores/investStorage';
import { useMitraStore } from '@/service/stores/mitraStorage';
import { useProductStore } from '@/service/stores/productStorage';
import { useToast } from 'primevue';
import { onMounted, ref } from 'vue';

const mitraStore = useMitraStore();
const investStore = useInvestStore();
const productStore = useProductStore();
const totalHewan = ref(0);
const totalInvest = ref(0);
const toast = useToast();
const totalMitra = ref(0);
const loading = ref(false);
const formatCurrency = (value) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR'
    }).format(value);
};

const getTotalProduct = async () => {
    try {
        loading.value = true;
        const res = await productStore.getTotalOfProduct();
        totalHewan.value = res;
    } catch (error) {
        toast.add({ severity: 'error', summary: 'Error', detail: 'Gagal mengambil data total hewan', life: 3000 });
    } finally {
        loading.value = false;
    }
};

const getTotalInvest = async () => {
    try {
        loading.value = true;
        const resInv = await investStore.getTotalInvest();
        totalInvest.value = resInv.data.data;
    } catch (error) {
        toast.add({ severity: 'error', summary: 'Error', detail: 'Gagal mengambil data total investasi', life: 3000 });
    } finally {
        loading.value = false;
    }
};

const getTotalMitra = async () => {
    try {
        loading.value = true;
        const resMitra = await mitraStore.getTotalMitra();
        totalMitra.value = resMitra.data.data;
    } catch (error) {
        toast.add({ severity: 'error', summary: 'Error', detail: 'Gagal mengambil data total mitra', life: 3000 });
    } finally {
        loading.value = false;
    }
};

onMounted(async () => {
    getTotalProduct();
    getTotalInvest();
    getTotalMitra();
});
</script>
<template>
    <div class="col-span-12 lg:col-span-6 xl:col-span-3">
        <div class="card mb-0">
            <div class="flex justify-between mb-4">
                <div>
                    <span class="block text-muted-color font-medium mb-4">Keseluruhan Hewan</span>
                    <div v-if="loading" class="text-surface-900 dark:text-surface-0 font-medium text-xl">Loading...</div>
                    <div v-else class="text-surface-900 dark:text-surface-0 font-medium text-xl">{{ totalHewan }}</div>
                </div>
                <div class="flex items-center justify-center bg-blue-100 dark:bg-blue-400/10 rounded-border" style="width: 2.5rem; height: 2.5rem">
                    <i class="pi pi-shopping-cart text-blue-500 text-xl!"></i>
                </div>
            </div>
        </div>
    </div>
    <div class="col-span-12 lg:col-span-6 xl:col-span-3">
        <div class="card mb-0">
            <div class="flex justify-between mb-4">
                <div>
                    <span class="block text-muted-color font-medium mb-4">Total Investasi Mitra</span>
                    <div v-if="loading" class="text-surface-900 dark:text-surface-0 font-medium text-xl">Loading...</div>
                    <div v-else class="text-surface-900 dark:text-surface-0 font-medium text-xl">{{ formatCurrency(totalInvest) }}</div>
                </div>
                <div class="flex items-center justify-center bg-orange-100 dark:bg-orange-400/10 rounded-border" style="width: 2.5rem; height: 2.5rem">
                    <i class="pi pi-dollar text-orange-500 text-xl!"></i>
                </div>
            </div>
        </div>
    </div>
    <div class="col-span-12 lg:col-span-6 xl:col-span-3">
        <div class="card mb-0">
            <div class="flex justify-between mb-4">
                <div>
                    <span class="block text-muted-color font-medium mb-4">Total Mitra Aktif</span>
                    <div v-if="loading" class="text-surface-900 dark:text-surface-0 font-medium text-xl">Loading...</div>
                    <div v-else class="text-surface-900 dark:text-surface-0 font-medium text-xl">{{ totalMitra }}</div>
                </div>
                <div class="flex items-center justify-center bg-cyan-100 dark:bg-cyan-400/10 rounded-border" style="width: 2.5rem; height: 2.5rem">
                    <i class="pi pi-users text-cyan-500 text-xl!"></i>
                </div>
            </div>
        </div>
    </div>
</template>
