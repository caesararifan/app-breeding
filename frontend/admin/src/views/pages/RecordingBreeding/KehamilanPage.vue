<script setup>
import { usePregnantStore } from '@/service/stores/kehamilanStorage';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

const toast = useToast();
const router = useRouter();
const pregnantStore = usePregnantStore();
const pregnantData = ref([]);
const selectedPregnant = ref(null);
const deleteProductDialog = ref(false);
function editKehamilan(pregnant) {
    router.push(`/kehamilan/edit/${pregnant.kode_kehamilan}`);
}

function detailKehamilan(pregnant) {
    router.push(`/kehamilan/detail/${pregnant.kode_kehamilan}`);
}

async function deleteKehamilan() {
    try {
        await pregnantStore.deletePregnant(selectedPregnant.value.kode_kehamilan);
        pregnantData.value = pregnantData.value.filter((item) => item.kode_kehamilan !== selectedPregnant.value.kode_kehamilan);

        deleteProductDialog.value = false;
        selectedPregnant.value = null;

        toast.add({
            severity: 'success',
            summary: 'Successful',
            detail: 'Breeding Deleted',
            life: 3000
        });
    } catch (error) {
        console.log('Error deleting breeding:', error);
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: error.response?.data?.messagee ?? 'Failed to delete breeding',
            life: 3000
        });
    }
}

function confirmDelete(data) {
    selectedPregnant.value = data;
    deleteProductDialog.value = true;
}

const getPregnant = async () => {
    try {
        const response = await pregnantStore.getPregnant();
        pregnantData.value = response.data.data;
        console.log(response.data.data);
    } catch (error) {
        console.error('Error fetching breeding: ', error);
    }
};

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

function getStatusLabel(status) {
    switch (status) {
        case 'Sudah Melahirkan':
            return 'success';
        case 'Sedang Hamil':
            return 'info';
        case 'Gagal':
            return 'danger';

        default:
            return null;
    }
}

onMounted(async () => {
    await getPregnant();
});
</script>
<template>
    <div>
        <div class="card">
            <Toolbar class="mb-6">
                <template #start>
                    <Button label="New" icon="pi pi-plus" severity="secondary" class="mr-2" as="router-link" :to="{ name: 'addKehamilan' }" />
                </template>

                <template #end>
                    <Button label="Export" icon="pi pi-upload" severity="secondary" @click="exportCSV($event)" />
                </template>
            </Toolbar>

            <DataTable
                ref="dt"
                :value="pregnantData"
                dataKey="kode_kehamilan"
                :paginator="true"
                :rows="10"
                :filters="filters"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                :rowsPerPageOptions="[5, 10, 25]"
                currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products"
            >
                <template #header>
                    <div class="flex flex-wrap gap-2 items-center justify-between">
                        <h4 class="m-0">List Data Kehamilan</h4>
                        <IconField>
                            <InputIcon>
                                <i class="pi pi-search" />
                            </InputIcon>
                            <InputText v-model="filters['global'].value" placeholder="Search..." />
                        </IconField>
                    </div>
                </template>

                <Column field="kode_kehamilan" header="Kode Kehamilan" sortable style="min-width: 4rem"></Column>
                <!-- <Column field="breeding_id" header="Kode Perkawinan" sortable style="min-width: 8rem"> </Column> -->
                <Column field="female_id" header="Kode Pejantan" sortable style="min-width: 4rem">
                    <template #body="slotProps"> {{ slotProps.data.breed.female.kode_product }}</template>
                </Column>
                <Column field="male_id" header="Kode Betina" sortable style="min-width: 4rem">
                    <template #body="slotProps"> {{ slotProps.data.breed.male.kode_product }}</template>
                </Column>
                <Column field="check_date" header="Tanggal PKB" sortable style="min-width: 12rem">
                    <template #body="slotProps">
                        {{ formatDate(slotProps.data.check_date) }}
                    </template></Column
                >
                <Column field="status" header="Status" sortable style="min-width: 8rem">
                    <template #body="slotProps">
                        <Tag :value="slotProps.data.status" :severity="getStatusLabel(slotProps.data.status)" />
                    </template>
                </Column>
                <Column :exportable="false" style="min-width: 12rem">
                    <template #body="slotProps">
                        <Button icon="pi pi-eye" outlined rounded class="mr-2" severity="info" @click="detailKehamilan(slotProps.data)" />
                        <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editKehamilan(slotProps.data)" />
                        <Button icon="pi pi-trash" outlined rounded severity="danger" @click="confirmDelete(slotProps.data)" />
                    </template>
                </Column>
            </DataTable>
        </div>

        <Dialog v-model:visible="deleteProductDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
            <div class="flex items-center gap-4">
                <i class="pi pi-exclamation-triangle text-3xl!" />
                <span v-if="selectedPregnant"
                    >Are you sure you want to delete <b>{{ selectedPregnant.kode_kehamilan }}</b
                    >?</span
                >
            </div>
            <template #footer>
                <Button label="No" icon="pi pi-times" text @click="deleteProductDialog = false" />
                <Button label="Yes" icon="pi pi-check" @click="deleteKehamilan" />
            </template>
        </Dialog>
    </div>
</template>
