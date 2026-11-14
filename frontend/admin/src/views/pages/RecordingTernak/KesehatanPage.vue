<script setup>
import { useKesehatanStore } from '@/service/stores/kesehatanStorage';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

const kesehatanStore = useKesehatanStore();
const kesehatanData = ref([]);
const toast = useToast();
const router = useRouter();
const selectedKesehatan = ref(null);
const deleteProductDialog = ref(false);

async function deleteKesehatan() {
    try {
        await kesehatanStore.deleteHealth(selectedKesehatan.value.kode_kesehatan);
        kesehatanData.value = kesehatanData.value.filter((item) => item.kode_kesehatan !== selectedKesehatan.value.kode_kesehatan);

        deleteKesehatan.value = false;
        selectedKesehatan.value = null;

        toast.add({
            severity: 'success',
            summary: 'Successful',
            detail: 'Data Kesehatan Deleted',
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
    selectedKesehatan.value = data;
    deleteProductDialog.value = true;
}

function editKesehatan(id) {
    router.push(`/kesehatan/edit/${id.kode_kesehatan}`);
}

function detailPenanganan(prod) {
    router.push(`/kesehatan/detail/${prod.kode_kesehatan}`);
}

const filters = ref({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS }
});

const formatDate = (value) => {
    if (!value) return '-';

    const date = new Date(value);

    return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(date);
};

const getKesehatan = async () => {
    const response = await kesehatanStore.getHealth();
    kesehatanData.value = response.data.data;
    console.log(response.data.data);
};

function getStatusLabel(status) {
    switch (status) {
        case 'sehat':
            return 'success';
        case 'penyembuhan':
            return 'info';
        case 'sakit':
            return 'danger';

        default:
            return null;
    }
}
onMounted(getKesehatan);
</script>
<template>
    <div>
        <div class="card">
            <Toolbar class="mb-6">
                <template #start>
                    <Button label="New" icon="pi pi-plus" severity="secondary" class="mr-2" as="router-link" :to="{ name: 'addKesehatan' }" />
                </template>
            </Toolbar>

            <DataTable
                ref="dt"
                :value="kesehatanData"
                dataKey="kode_kesehatan"
                :paginator="true"
                :rows="10"
                :filters="filters"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                :rowsPerPageOptions="[5, 10, 25]"
                currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products"
            >
                <template #header>
                    <div class="flex flex-wrap gap-2 items-center justify-between">
                        <h4 class="m-0">List Data Kesehatan Ternak</h4>
                        <IconField>
                            <InputIcon>
                                <i class="pi pi-search" />
                            </InputIcon>
                            <InputText v-model="filters['global'].value" placeholder="Search..." />
                        </IconField>
                    </div>
                </template>

                <Column field="kode_kesehatan" header="Kode Kesehatan" sortable style="min-width: 4rem"></Column>
                <Column header="Kode Hewan" sortable style="min-width: 4rem">
                    <template #body="slotProps">
                        {{ slotProps.data.product?.kode_product ?? '-' }}
                    </template>
                </Column>

                <Column field="diagnosa" header="Diagnosa Kesehatan" sortable style="min-width: 18rem"></Column>
                <Column field="check_date" header="Tanggal Pengecekan" sortable style="min-width: 12rem">
                    <template #body="slotProps">
                        {{ formatDate(slotProps.data.check_date) }}
                    </template></Column
                >
                <Column field="status_kesehatan" header="Status Hewan" sortable style="min-width: 4rem">
                    <template #body="slotProps">
                        <Tag :value="slotProps.data.status_kesehatan" :severity="getStatusLabel(slotProps.data.status_kesehatan)" />
                    </template>
                </Column>
                <Column :exportable="false" style="min-width: 12rem">
                    <template #body="slotProps">
                        <Button icon="pi pi-eye" outlined rounded severity="info" class="mr-2" @click="detailPenanganan(slotProps.data)" />
                        <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editKesehatan(slotProps.data)" />
                        <Button icon="pi pi-trash" outlined rounded severity="danger" @click="confirmDelete(slotProps.data)" />
                    </template>
                </Column>
            </DataTable>
        </div>

        <Dialog v-model:visible="deleteProductDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
            <div class="flex items-center gap-4">
                <i class="pi pi-exclamation-triangle text-3xl!" />
                <span v-if="selectedKesehatan"
                    >Are you sure you want to delete <b>{{ selectedKesehatan.kode_kesehatan }}</b
                    >?</span
                >
            </div>
            <template #footer>
                <Button label="No" icon="pi pi-times" text @click="deleteProductDialog = false" />
                <Button label="Yes" icon="pi pi-check" @click="deleteKesehatan" />
            </template>
        </Dialog>
    </div>
</template>
