<script setup>
import { useInvestStore } from '@/service/stores/investStorage';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

const toast = useToast();
const router = useRouter();
const invest = ref([]);
const expandedRows = ref([]);
const investStore = useInvestStore();
const deleteProductDialog = ref(false);
const selectedInvest = ref(null);

async function deleteInvest() {
    try {
        await investStore.deleteInvest(selectedInvest.value.kode_investasi);

        invest.value = invest.value.filter((item) => item.kode_investasi !== selectedInvest.value.kode_investasi);

        deleteProductDialog.value = false;
        selectedInvest.value = null;

        toast.add({
            severity: 'success',
            summary: 'Successful',
            detail: 'Investasi Deleted',
            life: 3000
        });
    } catch (error) {
        console.error('Error deleting invest:', error);
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: error.response?.data?.message ?? 'Failed to delete investment',
            life: 3000
        });
    }
}

function confirmDelete(data) {
    selectedInvest.value = data;
    deleteProductDialog.value = true;
}

function editInvestment(inves) {
    router.push(`/invest/edit/${inves.kode_investasi}`);
}

const getInvest = async () => {
    const response = await investStore.getInvestment();
    invest.value = response.data.data;
};

const detailInvestment = (data) => {
    router.push(`/invest/detail/${data.kode_investasi}`);
};

onMounted(getInvest);

const filters = ref({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS }
});

const formatCurrency = (value) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR'
    }).format(value);
};

const formatDate = (value) => {
    if (!value) return '-';

    const date = new Date(value);

    return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(date);
};

const getStockSeverity = (data) => {
    switch (data.status) {
        case 'Diterima':
            return 'success';
        case 'Gagal':
            return 'danger';
    }
};
</script>
<template>
    <div class="card">
        <div class="font-bold text-2xl mb-4">Data Investasi</div>
        <DataTable
            v-model:expandedRows="expandedRows"
            :value="invest"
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
                        <Button label="Tambah Investasi" icon="pi pi-plus" severity="secondary" class="mr-2" as="router-link" :to="{ name: 'addInvestment' }" />
                        <Button label="Tambah Investasi Hewan" icon="pi pi-plus" severity="secondary" class="mr-2" as="router-link" :to="{ name: 'addInvestmentProduct' }" />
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

            <Column field="kode_investasi" header="Kode Investasi"></Column>
            <Column header="Nama Mitra">
                <template #body="slotProps">
                    {{ slotProps.data.users?.nama_users ?? '-' }}
                </template>
            </Column>
            <Column field="jumlah_inves" header="Jumlah Investasi">
                <template #body="slotProps">
                    {{ formatCurrency(slotProps.data.jumlah_inves) }}
                </template>
            </Column>
            <Column field="tanggal_investasi" header="Tanggal Investasi">
                <template #body="slotProps">
                    {{ formatDate(slotProps.data.tanggal_investasi) }}
                </template>
            </Column>
            <Column header="Status">
                <template #body="slotProps">
                    <Tag :value="slotProps.data.status" :severity="getStockSeverity(slotProps.data)" />
                </template>
            </Column>
            <Column :exportable="false" style="min-width: 12rem">
                <template #body="slotProps">
                    <Button icon="pi pi-eye" outlined rounded severity="info" class="mr-2" @click="detailInvestment(slotProps.data)" />
                    <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editInvestment(slotProps.data)" />
                    <Button icon="pi pi-trash" outlined rounded severity="danger" @click="confirmDelete(slotProps.data)" />
                </template>
            </Column>
        </DataTable>
    </div>

    <Dialog v-model:visible="deleteProductDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
        <div class="flex items-center gap-4">
            <i class="pi pi-exclamation-triangle text-3xl!" />
            <span v-if="selectedInvest">
                Are you sure you want to delete
                <b>{{ selectedInvest.kode_investasi }}</b
                >?
            </span>
        </div>
        <template #footer>
            <Button label="No" icon="pi pi-times" text @click="deleteProductDialog = false" />
            <Button label="Yes" icon="pi pi-check" @click="deleteInvest" />
        </template>
    </Dialog>
</template>
