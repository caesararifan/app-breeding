<script setup>
import { useSupplierStorage } from '@/service/stores/supplierStorage';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

const supplierStore = useSupplierStorage();
const supplier = ref([]);
const toast = useToast();
const router = useRouter();
const deleteProductDialog = ref(false);
const selectedSupplier = ref(null);

function editSupplier(supplier) {
    router.push(`/supplier/edit/${supplier.kode_supplier}`);
}

function confirmDelete(supplier) {
    selectedSupplier.value = supplier;
    deleteProductDialog.value = true;
}

const getSupplier = async () => {
    const response = await supplierStore.getSupplier();
    supplier.value = response.data.data;
};

async function deleteSupplier() {
    try {
        const response = await supplierStore.deleteSupplier(selectedSupplier.value.kode_supplier);
        supplier.value = supplier.value.filter((item) => item.kode_supplier !== selectedSupplier.value.kode_supplier);

        deleteProductDialog.value = false;
        selectedSupplier.value = null;

        toast.add({
            severity: 'success',
            summary: 'Successful',
            detail: response.data.message,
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

onMounted(getSupplier);
</script>
<template>
    <div>
        <div class="card">
            <Toolbar class="mb-6">
                <template #start>
                    <Button label="New" icon="pi pi-plus" severity="secondary" class="mr-2" as="router-link" :to="{ name: 'addSupplier' }" />
                </template>
            </Toolbar>

            <DataTable
                ref="dt"
                :value="supplier"
                dataKey="kode_supplier"
                :paginator="true"
                :rows="10"
                :filters="filters"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                :rowsPerPageOptions="[5, 10, 25]"
                currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products"
            >
                <template #header>
                    <div class="flex flex-wrap gap-2 items-center justify-between">
                        <h4 class="m-0">List Data Supplier</h4>
                        <IconField>
                            <InputIcon>
                                <i class="pi pi-search" />
                            </InputIcon>
                            <InputText v-model="filters['global'].value" placeholder="Search..." />
                        </IconField>
                    </div>
                </template>

                <Column field="kode_supplier" header="Kode Supplier" sortable style="min-width: 8rem"></Column>
                <Column field="nama_supplier" header="Nama Supplier" sortable style="min-width: 12rem"></Column>
                <Column field="no_supplier" header="Nomor Telpon Supplier" sortable style="min-width: 15rem"></Column>
                <Column :exportable="false" style="min-width: 12rem">
                    <template #body="slotProps">
                        <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editSupplier(slotProps.data)" />
                        <Button icon="pi pi-trash" outlined rounded severity="danger" @click="confirmDelete(slotProps.data)" />
                    </template>
                </Column>
            </DataTable>
        </div>

        <Dialog v-model:visible="deleteProductDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
            <div class="flex items-center gap-4">
                <i class="pi pi-exclamation-triangle text-3xl!" />
                <span v-if="selectedSupplier"
                    >Are you sure you want to delete <b>{{ selectedSupplier.kode_supplier }}</b
                    >?</span
                >
            </div>
            <template #footer>
                <Button label="No" icon="pi pi-times" text @click="deleteProductDialog = false" />
                <Button label="Yes" icon="pi pi-check" @click="deleteSupplier" />
            </template>
        </Dialog>
    </div>
</template>
