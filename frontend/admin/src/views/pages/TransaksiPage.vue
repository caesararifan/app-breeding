<script setup>
import { useTransaksiStore } from '@/service/stores/transaksiStorage';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue';
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const router = useRouter();
const route = useRoute();
const toast = useToast();
const transaksi = ref([]);
const transaksiStore = useTransaksiStore();
const selectedTransaksi = ref(null);
const deleteProductDialog = ref(false);
const expandedRows = ref([]);

async function deleteTransaksi() {
    try {
        await transaksiStore.deleteTransaksi(selectedTransaksi.value.kode_transaksi);

        transaksi.value = transaksi.value.filter((item) => item.kode_transaksi !== selectedTransaksi.value.kode_transaksi);

        deleteProductDialog.value = false;
        selectedTransaksi.value = null;

        toast.add({
            severity: 'success',
            summary: 'Successful',
            detail: 'Transaksi Deleted',
            life: 3000
        });
    } catch (error) {
        console.error('Error deleting transaksi:', error);
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: error.response?.data?.message ?? 'Failed to delete transaksi',
            life: 3000
        });
    }
}

function confirmDelete(data) {
    selectedTransaksi.value = data;
    deleteProductDialog.value = true;
}

function editTransaksi(data) {
    router.push(`/transaksi/edit/${data.kode_transaksi}`);
}

function detailTransaksi(data) {
    router.push(`/transaksi/detail/${data.kode_transaksi}`);
}

const formatDate = (value) => {
    if (!value) return '-';

    const date = new Date(value);

    return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(date);
};

const getInvest = async () => {
    const response = await transaksiStore.getTransaksi();
    transaksi.value = response.data.data;
};

onMounted(getInvest);

const filters = ref({
    global: {
        value: null,
        matchMode: FilterMatchMode.CONTAINS
    }
});
</script>

<template>
    <div class="card">
        <div class="font-bold text-2xl mb-4">Data Transaksi</div>
        <DataTable
            v-model:expandedRows="expandedRows"
            :value="transaksi"
            tableStyle="min-width: 60rem"
            :paginator="true"
            :rows="10"
            :filters="filters"
            paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
            :rowsPerPageOptions="[5, 10, 25]"
            currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products"
        >
            <template #header>
                <Toolbar class="mb-4">
                    <template #start>
                        <Button label="Tambah Transaksi" icon="pi pi-plus" severity="secondary" class="mr-2" as="router-link" :to="{ name: 'addTransaksi' }" />
                    </template>

                    <template #end>
                        <IconField>
                            <InputIcon>
                                <i class="pi pi-search" />
                            </InputIcon>
                            <InputText v-model="filters.global.value" placeholder="Search..." />
                        </IconField>
                    </template>
                </Toolbar>
            </template>

            <Column field="kode_transaksi" header="Kode Transaksi"></Column>
            <Column field="nama_pembeli" header="Nama Pembeli"></Column>
            <Column field="tanggal_transaksi" header="Tanggal Transaksi">
                <template #body="slotProps">
                    {{ formatDate(slotProps.data.tanggal_transaksi) }}
                </template>
            </Column>
            <Column :exportable="false" style="min-width: 12rem">
                <template #body="slotProps">
                    <Button icon="pi pi-eye" outlined rounded severity="info" class="mr-2" @click="detailTransaksi(slotProps.data)" />
                    <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editTransaksi(slotProps.data)" />
                    <Button icon="pi pi-trash" outlined rounded severity="danger" @click="confirmDelete(slotProps.data)" />
                </template>
            </Column>
        </DataTable>
    </div>

    <Dialog v-model:visible="deleteProductDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
        <div class="flex items-center gap-4">
            <i class="pi pi-exclamation-triangle text-3xl!" />
            <span v-if="selectedTransaksi">
                Are you sure you want to delete
                <b>{{ selectedTransaksi.kode_transaksi }}</b
                >?
            </span>
        </div>
        <template #footer>
            <Button label="No" icon="pi pi-times" text @click="deleteProductDialog = false" />
            <Button label="Yes" icon="pi pi-check" @click="deleteTransaksi" />
        </template>
    </Dialog>
</template>
