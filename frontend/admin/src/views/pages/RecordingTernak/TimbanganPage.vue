<script setup>
import { useTimbanganStorage } from '@/service/stores/timbanganStorage';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const deleteProductDialog = ref(false);
const selectedTimbangan = ref(null);
const toast = useToast();
const timbanganStore = useTimbanganStorage();
const timbanganData = ref([]);

function confirmDelete(data) {
    selectedTimbangan.value = data;
    deleteProductDialog.value = true;
}

function editTimbangan(data) {
    router.push(`/timbangan/edit/${data.kode_timbangan}`);
}

async function deleteTimbangan() {
    try {
        await timbanganStore.deleteTimbangan(selectedTimbangan.value.kode_timbangan);
        timbanganData.value = timbanganData.value.filter((item) => item.kode_timbangan !== selectedTimbangan.value.kode_timbangan);

        deleteProductDialog.value = false;
        selectedTimbangan.value = null;

        toast.add({
            severity: 'success',
            summary: 'Successful',
            detail: 'Timbangan Deleted',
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

const getTimbangan = async () => {
    const response = await timbanganStore.getTimbangan();
    timbanganData.value = response.data.data;
};
onMounted(getTimbangan);
</script>
<template>
    <div class="card">
        <Toolbar class="mb-6">
            <template #start>
                <Button label="New" icon="pi pi-plus" severity="secondary" class="mr-2" as="router-link" :to="{ name: 'addTimbangan' }" />
            </template>
        </Toolbar>

        <DataTable
            ref="dt"
            :value="timbanganData"
            dataKey="kode_timbangan"
            :paginator="true"
            :rows="10"
            :filters="filters"
            paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
            :rowsPerPageOptions="[5, 10, 25]"
            currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products"
        >
            <template #header>
                <div class="flex flex-wrap gap-2 items-center justify-between">
                    <h4 class="m-0">List Data Timbangan</h4>
                    <IconField>
                        <InputIcon>
                            <i class="pi pi-search" />
                        </InputIcon>
                        <InputText v-model="filters['global'].value" placeholder="Search..." />
                    </IconField>
                </div>
            </template>

            <Column field="kode_timbangan" header="Kode Timbangan" sortable style="min-width: 8rem"></Column>
            <Column field="product_id" header="Kode Product" sortable style="min-width: 12rem">
                <template #body="slotProps">
                    {{ slotProps.data.goats.kode_product }}
                </template>
            </Column>
            <Column field="bobot" header="Bobot" sortable style="min-width: 8rem">
                <template #body="slotProps"> {{ slotProps.data.bobot }} Kg </template>
            </Column>
            <Column field="tanggal" header="Tanggal Timbangan">
                <template #body="slotProps">
                    {{ formatDate(slotProps.data.tanggal) }}
                </template>
            </Column>
            <Column :exportable="false" style="min-width: 12rem">
                <template #body="slotProps">
                    <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editTimbangan(slotProps.data)" />
                    <Button icon="pi pi-trash" outlined rounded severity="danger" @click="confirmDelete(slotProps.data)" />
                </template>
            </Column>
        </DataTable>
    </div>

    <Dialog v-model:visible="deleteProductDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
        <div class="flex items-center gap-4">
            <i class="pi pi-exclamation-triangle text-3xl!" />
            <span v-if="selectedTimbangan">
                Are you sure you want to delete
                <b>{{ selectedTimbangan.kode_timbangan }}</b
                >?
            </span>
        </div>
        <template #footer>
            <Button label="No" icon="pi pi-times" text @click="deleteProductDialog = false" />
            <Button label="Yes" icon="pi pi-check" @click="deleteTimbangan" />
        </template>
    </Dialog>
</template>
