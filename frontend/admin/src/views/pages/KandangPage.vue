<script setup>
import { useKandangStore } from '@/service/stores/kandangStorage';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

const kandangStore = useKandangStore();
const toast = useToast();
const router = useRouter();
const kandang = ref([]);
const deleteProductDialog = ref(false);
const selectedKandang = ref(null);

function editKandang(kandang) {
    router.push(`/kandang/edit/${kandang.kode_kandang}`);
}

function confirmDelete(kandang) {
    selectedKandang.value = kandang;
    deleteProductDialog.value = true;
}

const getKandang = async () => {
    const response = await kandangStore.fetchKandangs();
    kandang.value = response;
};

async function deleteKandang() {
    try {
        await kandangStore.deleteKandang(selectedKandang.value.kode_kandang);
        kandang.value = kandang.value.filter((item) => item.kode_kandang !== selectedKandang.value.kode_kandang);

        deleteProductDialog.value = false;
        selectedKandang.value = null;

        toast.add({
            severity: 'success',
            summary: 'Successful',
            detail: 'Kandang Deleted',
            life: 3000
        });
    } catch (error) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: error.response.data.message ?? 'Failed to delete Kandang',
            life: 3000
        });
    }
}

const filters = ref({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS }
});

onMounted(getKandang);
</script>
<template>
    <div>
        <div class="card">
            <Toolbar class="mb-6">
                <template #start>
                    <Button label="New" icon="pi pi-plus" severity="secondary" class="mr-2" as="router-link" :to="{ name: 'addKandang' }" />
                </template>
            </Toolbar>

            <DataTable
                ref="dt"
                :value="kandang"
                dataKey="kode_kandang"
                :paginator="true"
                :rows="10"
                :filters="filters"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                :rowsPerPageOptions="[5, 10, 25]"
                currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products"
            >
                <template #header>
                    <div class="flex flex-wrap gap-2 items-center justify-between">
                        <h4 class="m-0">List Data Kandang</h4>
                        <IconField>
                            <InputIcon>
                                <i class="pi pi-search" />
                            </InputIcon>
                            <InputText v-model="filters['global'].value" placeholder="Search..." />
                        </IconField>
                    </div>
                </template>

                <Column field="kode_kandang" header="Kode Kandang" sortable style="min-width: 8rem"></Column>
                <Column field="type_kandang" header="Type Kandang" sortable style="min-width: 12rem"></Column>
                <Column field="jumlah_kambing" header="Jumlah Domba" sortable style="min-width: 8rem">
                    <template #body="slotProps">
                        <span>{{ slotProps.data.jumlah_kambing }} Domba</span>
                    </template>
                </Column>
                <Column field="lokasi" header="Lokasi Kandang" sortable style="min-width: 12rem"></Column>
                <Column :exportable="false" style="min-width: 12rem">
                    <template #body="slotProps">
                        <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editKandang(slotProps.data)" />
                        <Button icon="pi pi-trash" outlined rounded severity="danger" @click="confirmDelete(slotProps.data)" />
                    </template>
                </Column>
            </DataTable>
        </div>

        <Dialog v-model:visible="deleteProductDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
            <div class="flex items-center gap-4">
                <i class="pi pi-exclamation-triangle text-3xl!" />
                <span v-if="selectedKandang"
                    >Are you sure you want to delete <b>{{ selectedKandang.kode_kandang }}</b
                    >?</span
                >
            </div>
            <template #footer>
                <Button label="No" icon="pi pi-times" text @click="deleteProductDialog = false" />
                <Button label="Yes" icon="pi pi-check" @click="deleteKandang" />
            </template>
        </Dialog>
    </div>
</template>
