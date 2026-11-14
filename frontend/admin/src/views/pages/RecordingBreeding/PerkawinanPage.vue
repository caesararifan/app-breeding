<script setup>
import { useBreedingStore } from '@/service/stores/perkawinanStorage';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

const filters = ref({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS }
});

const router = useRouter();
const toast = useToast();
const breeding = ref([]);
const breedingStore = useBreedingStore();
const deleteProductDialog = ref(false);
const selectedBreeding = ref(null);

const formatDate = (value) => {
    if (!value) return '-';

    const date = new Date(value);

    return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(date);
};

const getBreeding = async () => {
    try {
        const response = await breedingStore.getBreeding();
        breeding.value = response.data.data;
    } catch (error) {
        console.error('Error fetching breeding: ', error);
    }
};

function editProduct(breeding) {
    router.push(`/perkawinan/edit/${breeding.kode_breeding}`);
}

function detailBreeding(breeding) {
    router.push(`/perkawinan/detail/${breeding.kode_breeding}`);
}

function confirmDelete(data) {
    selectedBreeding.value = data;
    deleteProductDialog.value = true;
}

async function deleteProduct() {
    try {
        await breedingStore.deleteBreeding(selectedBreeding.value.kode_breeding);
        breeding.value = breeding.value.filter((item) => item.kode_breeding !== selectedBreeding.value.kode_breeding);

        deleteProductDialog.value = false;
        selectedBreeding.value = null;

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

function getStatusLabel(status) {
    switch (status) {
        case 'Proses':
            return 'info';
        case 'Tahap Kedua':
            return 'success';
        case 'Tahap Ketiga':
            return 'success';
        case 'Tahap Kesatu':
            return 'success';
        case 'Gagal':
            return 'danger';

        default:
            return null;
    }
}

onMounted(async () => {
    await getBreeding();
});
</script>
<template>
    <div>
        <div class="card">
            <Toolbar class="mb-6">
                <template #start>
                    <Button label="New" icon="pi pi-plus" severity="secondary" class="mr-2" as="router-link" :to="{ name: 'addPerkawinan' }" />
                </template>
            </Toolbar>

            <DataTable
                ref="dt"
                :value="breeding"
                dataKey="kode_breeding"
                :paginator="true"
                :rows="10"
                :filters="filters"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                :rowsPerPageOptions="[5, 10, 25]"
                currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products"
            >
                <template #header>
                    <div class="flex flex-wrap gap-2 items-center justify-between">
                        <h4 class="m-0">List Data Perkawinan</h4>
                        <IconField>
                            <InputIcon>
                                <i class="pi pi-search" />
                            </InputIcon>
                            <InputText v-model="filters['global'].value" placeholder="Search..." />
                        </IconField>
                    </div>
                </template>

                <Column field="kode_breeding" header="Kode Perkawinan" sortable style="min-width: 4rem"></Column>
                <Column field="female_id" header=" Betina" sortable style="min-width: 14rem">
                    <template #body="slotProps"> {{ slotProps.data.female.kode_product }} - {{ slotProps.data.female.type_product }} </template>
                </Column>
                <Column field="male_id" header="Kode Pejantan" sortable style="min-width: 14rem">
                    <template #body="slotProps"> {{ slotProps.data.male.kode_product }} - {{ slotProps.data.male.type_product }} </template></Column
                >
                <Column field="tanggal_pkb" header="Tanggal Breeding" sortable style="min-width: 12rem">
                    <template #body="slotProps">
                        {{ formatDate(slotProps.data.tanggal_pkb) }}
                    </template></Column
                >
                <Column field="status" header="Status" sortable style="min-width: 4rem">
                    <template #body="slotProps">
                        <Tag :value="slotProps.data.status" :severity="getStatusLabel(slotProps.data.status)" />
                    </template>
                </Column>
                <Column :exportable="false" style="min-width: 12rem">
                    <template #body="slotProps">
                        <Button icon="pi pi-eye" outlined rounded class="mr-2" severity="info" @click="detailBreeding(slotProps.data)" />
                        <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editProduct(slotProps.data)" />
                        <Button icon="pi pi-trash" outlined rounded severity="danger" @click="confirmDelete(slotProps.data)" />
                    </template>
                </Column>
            </DataTable>
        </div>

        <Dialog v-model:visible="deleteProductDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
            <div class="flex items-center gap-4">
                <i class="pi pi-exclamation-triangle text-3xl!" />
                <span v-if="selectedBreeding"
                    >Are you sure you want to delete <b>{{ selectedBreeding.kode_breeding }}</b
                    >?</span
                >
            </div>
            <template #footer>
                <Button label="No" icon="pi pi-times" text @click="deleteProductDialog = false" />
                <Button label="Yes" icon="pi pi-check" @click="deleteProduct" />
            </template>
        </Dialog>
    </div>
</template>
