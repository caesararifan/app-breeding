<script setup>
import { usePenangananStore } from '@/service/stores/penangananStorage';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const penangananData = ref([]);
const penangananStore = usePenangananStore();
const deleteProductDialog = ref(false);
const selectedPenanganan = ref(null);
const toast = useToast();

function confirmDelete(data) {
    selectedPenanganan.value = data;
    deleteProductDialog.value = true;
}

function editPenanganan(penanganan) {
    router.push(`/penanganan/edit/${penanganan.kode_penanganan}`);
}

async function deletePenanganan() {
    try {
        await penangananStore.deletePenaganan(selectedPenanganan.value.kode_penanganan);
        penangananData.value = penangananData.value.filter((item) => item.kode_penanganan !== selectedPenanganan.value.kode_penanganan);

        deleteProductDialog.value = false;
        selectedPenanganan.value = null;

        toast.add({
            severity: 'success',
            summary: 'Successful',
            detail: 'Penanganan Deleted',
            life: 3000
        });
    } catch (error) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: error.response?.data?.message ?? 'Failed to delete penanganan',
            life: 3000
        });
    }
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

const filters = ref({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS }
});

const getPenanganan = async () => {
    const response = await penangananStore.getPenanganan();
    penangananData.value = response.data.data;
};
onMounted(getPenanganan);
</script>
<template>
    <div class="card">
        <Toolbar class="mb-6">
            <template #start>
                <Button label="New" icon="pi pi-plus" severity="secondary" class="mr-2" as="router-link" :to="{ name: 'addPenanganan' }" />
            </template>
        </Toolbar>

        <DataTable
            ref="dt"
            :value="penangananData"
            dataKey="kode_penanganan"
            :paginator="true"
            :rows="10"
            :filters="filters"
            paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
            :rowsPerPageOptions="[5, 10, 25]"
            currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products"
        >
            <template #header>
                <div class="flex flex-wrap gap-2 items-center justify-between">
                    <h4 class="m-0">List Data Penanganan</h4>
                    <IconField>
                        <InputIcon>
                            <i class="pi pi-search" />
                        </InputIcon>
                        <InputText v-model="filters['global'].value" placeholder="Search..." />
                    </IconField>
                </div>
            </template>

            <Column field="kode_penanganan" header="Kode Penanganan" sortable style="min-width: 4rem"></Column>
            <Column field="judul_penanganan" header="Judul Penanganan" sortable style="min-width: 12rem"></Column>
            <Column header="Nama Obat" style="min-width: 12rem">
                <template #body="slotProps">
                    <ul v-if="slotProps.data.items?.length">
                        <li v-for="item in slotProps.data.items" :key="item.id_item_penanganan">{{ item.obat?.nama_obat ?? '-' }}</li>
                    </ul>
                    <span v-else>-</span>
                </template>
            </Column>

            <Column field="tanggal_penanganan" header="Tanggal Penanganan">
                <template #body="slotProps">
                    {{ formatDate(slotProps.data.tanggal_penanganan) }}
                </template>
            </Column>
            <Column :exportable="false" style="min-width: 12rem">
                <template #body="slotProps">
                    <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editPenanganan(slotProps.data)" />
                    <Button icon="pi pi-trash" outlined rounded severity="danger" @click="confirmDelete(slotProps.data)" />
                </template>
            </Column>
        </DataTable>
    </div>

    <Dialog v-model:visible="deleteProductDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
        <div class="flex items-center gap-4">
            <i class="pi pi-exclamation-triangle text-3xl!" />
            <span v-if="selectedPenanganan">
                Are you sure you want to delete
                <b>{{ selectedPenanganan.kode_penanganan }}</b
                >?
            </span>
        </div>
        <template #footer>
            <Button label="No" icon="pi pi-times" text @click="deleteProductDialog = false" />
            <Button label="Yes" icon="pi pi-check" @click="deletePenanganan" />
        </template>
    </Dialog>
</template>
