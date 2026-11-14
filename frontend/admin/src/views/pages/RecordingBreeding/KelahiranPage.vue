<script setup>
import { useBirthStorage } from '@/service/stores/birthStorage';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const toast = useToast();
const deleteProductDialog = ref(false);
const selectedBirth = ref(null);
const birthStorage = useBirthStorage();
const birth = ref([]);
const filters = ref({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS }
});

function editProduct(birth) {
    router.push(`/kelahiran/edit/${birth.kode_kelahiran}`);
}

function confirmDelete(data) {
    selectedBirth.value = data;
    deleteProductDialog.value = true;
}

function detailKelahiran(birth) {
    router.push(`/kelahiran/detail/${birth.kode_kelahiran}`);
}

async function deleteBirth() {
    try {
        await birthStorage.deleteBirth(selectedBirth.value.kode_kelahiran);
        birth.value = birth.value.filter((item) => item.kode_kelahiran !== selectedBirth.value.kode_kelahiran);

        deleteProductDialog.value = false;
        selectedBirth.value = null;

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

const getBirth = async () => {
    try {
        const response = await birthStorage.getBirth();
        birth.value = response.data.data;
    } catch (error) {
        console.error('Error fetching data kelahiran:', error);
    }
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

onMounted(async () => {
    await getBirth();
});
</script>
<template>
    <div>
        <div class="card">
            <Toolbar class="mb-6">
                <template #start>
                    <Button label="New" icon="pi pi-plus" severity="secondary" class="mr-2" as="router-link" :to="{ name: 'addKelahiran' }" />
                </template>
            </Toolbar>

            <DataTable
                ref="dt"
                :value="birth"
                dataKey="kode_kelahiran"
                :paginator="true"
                :rows="10"
                :filters="filters"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                :rowsPerPageOptions="[5, 10, 25]"
                currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products"
            >
                <template #header>
                    <div class="flex flex-wrap gap-2 items-center justify-between">
                        <h4 class="m-0">List Data Kelahiran</h4>
                        <IconField>
                            <InputIcon>
                                <i class="pi pi-search" />
                            </InputIcon>
                            <InputText v-model="filters['global'].value" placeholder="Search..." />
                        </IconField>
                    </div>
                </template>

                <Column field="kode_kelahiran" header="Kode Kelahiran" sortable style="min-width: 12rem"></Column>
                <Column field="offspring_count" header="Jumlah Anakan" sortable style="min-width: 8rem">
                    <template #body="slotProps"> {{ slotProps.data.offspring_count }} Domba </template>
                </Column>
                <Column field="birth_date" header="Tanggal Lahir" sortable style="min-width: 8rem">
                    <template #body="slotProps">
                        {{ formatDate(slotProps.data.birth_date) }}
                    </template></Column
                >
                <Column field="notes" header="Catatan" sortable style="min-width: 16rem"></Column>
                <Column :exportable="false" style="min-width: 12rem">
                    <template #body="slotProps">
                        <Button icon="pi pi-eye" outlined rounded class="mr-2" severity="info" @click="detailKelahiran(slotProps.data)" />
                        <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editProduct(slotProps.data)" />
                        <Button icon="pi pi-trash" outlined rounded severity="danger" @click="confirmDelete(slotProps.data)" />
                    </template>
                </Column>
            </DataTable>
        </div>

        <Dialog v-model:visible="deleteProductDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
            <div class="flex items-center gap-4">
                <i class="pi pi-exclamation-triangle text-3xl!" />
                <span v-if="selectedBirth"
                    >Are you sure you want to delete <b>{{ selectedBirth.kode_kelahiran }}</b
                    >?</span
                >
            </div>
            <template #footer>
                <Button label="No" icon="pi pi-times" text @click="deleteProductDialog = false" />
                <Button label="Yes" icon="pi pi-check" @click="deleteBirth" />
            </template>
        </Dialog>
    </div>
</template>
