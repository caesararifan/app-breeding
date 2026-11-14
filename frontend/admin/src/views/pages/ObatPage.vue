<script setup>
import { useObatStore } from '@/service/stores/obatStorage';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const toast = useToast();
const obatStore = useObatStore();
const deleteProductDialog = ref(false);
const selectedObat = ref(null);
const obatData = ref([]);
const filters = ref({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS }
});

function editObat(obat) {
    router.push(`/obat/edit/${obat.kode_obat}`);
}

function confirmDelete(data) {
    selectedObat.value = data;
    deleteProductDialog.value = true;
}

async function deleteObat() {
    try {
        await obatStore.deleteObat(selectedObat.value.kode_obat);
        obatData.value = obatData.value.filter((item) => item.kode_obat !== selectedObat.value.kode_obat);

        deleteProductDialog.value = false;
        selectedObat.value = null;

        toast.add({
            severity: 'success',
            summary: 'Successful',
            detail: 'Breeding Deleted',
            life: 3000
        });
    } catch (error) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: error.response?.data?.messagee ?? 'Failed to delete breeding',
            life: 3000
        });
    }
}

const getObat = async () => {
    try {
        const response = await obatStore.getObat();
        obatData.value = response.data.data;
    } catch (error) {
        console.error('Error fetching data kelahiran:', error);
    }
};

onMounted(async () => {
    await getObat();
});
</script>
<template>
    <div>
        <div class="card">
            <Toolbar class="mb-6">
                <template #start>
                    <Button label="New" icon="pi pi-plus" severity="secondary" class="mr-2" as="router-link" :to="{ name: 'addObat' }" />
                </template>
            </Toolbar>

            <DataTable
                ref="dt"
                :value="obatData"
                dataKey="kode_obat"
                :paginator="true"
                :rows="10"
                :filters="filters"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                :rowsPerPageOptions="[5, 10, 25]"
                currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products"
            >
                <template #header>
                    <div class="flex flex-wrap gap-2 items-center justify-between">
                        <h4 class="m-0">List Data Obat</h4>
                        <IconField>
                            <InputIcon>
                                <i class="pi pi-search" />
                            </InputIcon>
                            <InputText v-model="filters['global'].value" placeholder="Search..." />
                        </IconField>
                    </div>
                </template>

                <Column field="kode_obat" header="Kode Obat" sortable style="min-width: 8rem"></Column>
                <Column field="nama_obat" header="Nama Obat" sortable style="min-width: 12rem"></Column>
                <Column field="stock_obat" header="Stock Obat" sortable style="min-width: 8rem"></Column>
                <Column field="type_obat" header="Type Obat" sortable style="min-width: 12rem"></Column>
                <Column :exportable="false" style="min-width: 12rem">
                    <template #body="slotProps">
                        <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editObat(slotProps.data)" />
                        <Button icon="pi pi-trash" outlined rounded severity="danger" @click="confirmDelete(slotProps.data)" />
                    </template>
                </Column>
            </DataTable>
        </div>

        <Dialog v-model:visible="deleteProductDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
            <div class="flex items-center gap-4">
                <i class="pi pi-exclamation-triangle text-3xl!" />
                <span v-if="selectedObat"
                    >Are you sure you want to delete <b>{{ selectedObat.kode_obat }}</b
                    >?</span
                >
            </div>
            <template #footer>
                <Button label="No" icon="pi pi-times" text @click="deleteProductDialog = false" />
                <Button label="Yes" icon="pi pi-check" @click="deleteObat" />
            </template>
        </Dialog>
    </div>
</template>
