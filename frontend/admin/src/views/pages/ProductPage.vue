<script setup>
import { useProductStore } from '@/service/stores/productStorage';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue/usetoast';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

const productApi = useProductStore();
onMounted(async () => {
    await getProducts();
});

const router = useRouter();
const toast = useToast();
const products = ref([]);
const deleteProductDialog = ref(false);
const deleteProductsDialog = ref(false);

const getProducts = async () => {
    try {
        const response = await productApi.getProducts();
        products.value = response.data.data;
        console.log(response.data.data);
    } catch (error) {
        console.error('Error fetching products:', error);
    }
};

async function deleteProduct() {
    try {
        await productApi.deleteProduct(product.value.kode_product);
        products.value = products.value.filter((val) => val.kode_product !== product.value.kode_product);
        deleteProductDialog.value = false;
        product.value = null;
        toast.add({ severity: 'success', summary: 'Successful', detail: 'Product Deleted', life: 3000 });
    } catch (error) {
        console.error('Error deleting product:', error);
        toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to delete product', life: 3000 });
    }
}

function editProduct(prod) {
    router.push(`/products/edit/${prod.kode_product}`);
}

const product = ref({});
const selectedProducts = ref();
const filters = ref({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS }
});

function confirmDeleteProduct(row) {
    product.value = row;
    deleteProductDialog.value = true;
}

function deleteSelectedProducts() {
    products.value = products.value.filter((val) => !selectedProducts.value.includes(val));
    deleteProductsDialog.value = false;
    selectedProducts.value = null;
    toast.add({ severity: 'success', summary: 'Successful', detail: 'Products Deleted', life: 3000 });
}

function getStatusLabel(status) {
    switch (status) {
        case 'Terjual':
            return 'success';
        case 'Hidup':
            return 'info';
        case 'Mati':
            return 'danger';

        default:
            return null;
    }
}
</script>
<template>
    <div>
        <div class="card">
            <Toolbar class="mb-6">
                <template #start>
                    <Button label="Tambah Indukan" icon="pi pi-plus" severity="secondary" class="mr-2" as="router-link" :to="{ name: 'addProduct' }" />
                    <Button label="Tambah Anakan" icon="pi pi-plus" severity="secondary" class="mr-2" as="router-link" :to="{ name: 'addProductChild' }" />
                    <!-- <Button label="Delete" icon="pi pi-trash" severity="secondary" @click="confirmDeleteSelected" :disabled="!selectedProducts || !selectedProducts.length" /> -->
                </template>

                <!-- <template #end>
                    <Button label="Export" icon="pi pi-upload" severity="secondary" @click="exportCSV($event)" />
                </template> -->
            </Toolbar>

            <DataTable
                ref="dt"
                v-model:selection="selectedProducts"
                :value="products"
                dataKey="kode_product"
                :paginator="true"
                :rows="10"
                :filters="filters"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                :rowsPerPageOptions="[5, 10, 25]"
                currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products"
            >
                <template #header>
                    <div class="flex flex-wrap gap-2 items-center justify-between">
                        <h4 class="m-0">List Domba</h4>
                        <IconField>
                            <InputIcon>
                                <i class="pi pi-search" />
                            </InputIcon>
                            <InputText v-model="filters['global'].value" placeholder="Search..." />
                        </IconField>
                    </div>
                </template>

                <!-- <Column selectionMode="multiple" style="width: 3rem" :exportable="false"></Column> -->
                <Column field="kode_product" header="Kode Domba" sortable style="min-width: 10rem"></Column>
                <Column field="type_product" header="Jenis" sortable style="min-width: 8rem"></Column>
                <Column field="jenis_product" header="Kategori" sortable style="min-width: 8rem"></Column>
                <Column field="kandang_id" header="Kandang" sortable style="min-width: 8rem">
                    <template #body="slotProps"> {{ slotProps.data.cage?.lokasi ?? '-' }} </template>
                </Column>
                <Column field="status" header="Status" sortable style="min-width: 12rem">
                    <template #body="product">
                        <Tag :value="product.data.status" :severity="getStatusLabel(product.data.status)" />
                    </template>
                </Column>
                <Column :exportable="false" style="min-width: 12rem">
                    <template #body="product">
                        <Button icon="pi pi-eye" outlined rounded severity="info" class="mr-2" as="router-link" :to="`/products/detail/${product.data.kode_product}`" />
                        <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editProduct(product.data)" />
                        <Button icon="pi pi-trash" outlined rounded severity="danger" @click="confirmDeleteProduct(product.data)" />
                    </template>
                </Column>
            </DataTable>
        </div>

        <Dialog v-model:visible="deleteProductDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
            <div class="flex items-center gap-4">
                <i class="pi pi-exclamation-triangle text-3xl!" />
                <span v-if="product"
                    >Are you sure you want to delete <b>{{ product.kode_product }}</b
                    >?</span
                >
            </div>
            <template #footer>
                <Button label="No" icon="pi pi-times" text @click="deleteProductDialog = false" />
                <Button label="Yes" icon="pi pi-check" @click="deleteProduct" />
            </template>
        </Dialog>

        <Dialog v-model:visible="deleteProductsDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
            <div class="flex items-center gap-4">
                <i class="pi pi-exclamation-triangle text-3xl!" />
                <span v-if="product">Are you sure you want to delete the selected products?</span>
            </div>
            <template #footer>
                <Button label="No" icon="pi pi-times" text @click="deleteProductsDialog = false" />
                <Button label="Yes" icon="pi pi-check" text @click="deleteSelectedProducts" />
            </template>
        </Dialog>
    </div>
</template>
