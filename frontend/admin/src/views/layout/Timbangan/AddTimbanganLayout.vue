<script setup>
import { useProductStore } from '@/service/stores/productStorage';
import { useTimbanganStorage } from '@/service/stores/timbanganStorage';
import { useToast } from 'primevue';
import { nextTick, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const toast = useToast();
const idProduct = ref([]);
const calendarValue = ref(null);
const selectedProductValue = ref(null);
const productFilteredValue = ref(null);
const productStore = useProductStore();
const isLoading = ref(false);
const timbanganStore = useTimbanganStorage();

const searchProduct = (event) => {
    const query = event.query.toLowerCase();
    productFilteredValue.value = idProduct.value.filter((i) => i.kode_product.toLowerCase().includes(query) || i.type_product.toLowerCase().includes(query));
};

const onProductSelect = (event) => {
    form.value.product_id = event.value.kode_product;
};

watch(calendarValue, (val) => {
    if (!val) {
        form.value.tanggal = null;
        return;
    }

    const yyyy = val.getFullYear();
    const mm = String(val.getMonth() + 1).padStart(2, '0');
    const dd = String(val.getDate()).padStart(2, '0');

    form.value.tanggal = `${yyyy}-${mm}-${dd}`;
});

const form = ref({
    product_id: '',
    bobot: '',
    tanggal: ''
});

const addTimbangan = async () => {
    try {
        isLoading.value = true;
        const formData = new FormData();

        Object.entries(form.value).forEach(([key, value]) => {
            if (value === null || value === '') return;
            formData.append(key, value);
        });

        await timbanganStore.addTimbangan(formData);
        await nextTick();

        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Data Timbangan added successfully',
            life: 3000
        });

        setTimeout(() => {
            router.push('/timbangan');
        }, 500);
    } catch (error) {
        console.log(error);
        const messages = Object.values(error.response.errors || {})
            .flat()
            .join(', ');

        //toast ketika gagal
        toast.add({
            severity: 'error',
            summary: 'Validation Error',
            detail: messages,
            life: 5000
        });
    } finally {
        isLoading.value = false;
    }
};

onMounted(async () => {
    const getProduct = await productStore.getProducts();
    const responseProduct = getProduct.data.data;
    idProduct.value = responseProduct.map((i) => ({
        ...i,
        label: `${i.kode_product} - ${i.type_product}`
    }));
});
</script>
<template>
    <Fluid>
        <form>
            <div class="flex mt-8">
                <div class="card flex flex-col gap-4 w-full">
                    <div class="font-semibold text-xl">Tambah Data Timbangan</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <!-- Form Nama Pemilik -->
                        <div class="flex flex-col gap-2 w-full">
                            <label for="product_id">Kode Product</label>
                            <AutoComplete v-model="selectedProductValue" :suggestions="productFilteredValue" @item-select="onProductSelect" forceSelection optionLabel="label" placeholder="Cari ID Product" @complete="searchProduct" dropdown />
                        </div>
                    </div>

                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-col gap-2 w-full">
                            <label for="bobot">Bobot</label>
                            <InputText id="bobot" type="number" v-model="form.bobot" />
                        </div>

                        <div class="flex flex-col gap-2 w-full">
                            <label for="tanggal">Tanggal Timbangan</label>
                            <DatePicker :showIcon="true" :showButtonBar="true" v-model="calendarValue" id="tanggal"></DatePicker>
                        </div>
                    </div>
                    <Button label="Simpan Data Timbangan" icon="pi pi-save" class="mr-2 mb-2" type="button" @click="addTimbangan"></Button>
                    <Button label="Cancel" icon="pi pi-times" class="mr-2 mb-2" severity="danger" type="reset" as="router-link" :to="{ name: 'timbangan' }"></Button>
                </div>
            </div>
        </form>
    </Fluid>

    <!-- LOADING OVERLAY -->
    <div v-if="isLoading" class="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div class="flex flex-col items-center gap-4">
            <ProgressSpinner strokeWidth="4" animationDuration=".8s" style="width: 60px; height: 60px" />
            <span class="text-white font-medium text-sm"> Menyimpan data timbangan... </span>
        </div>
    </div>
</template>
