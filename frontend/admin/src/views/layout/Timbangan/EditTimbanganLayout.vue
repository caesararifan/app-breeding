<script setup>
import { useProductStore } from '@/service/stores/productStorage';
import { useTimbanganStorage } from '@/service/stores/timbanganStorage';
import { useToast } from 'primevue';
import { nextTick, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const idProduct = ref([]);
const selectedProductValue = ref(null);
const productFilteredValue = ref(null);
const calendarValue = ref(null);
const productStore = useProductStore();
const router = useRouter();
const toast = useToast();
const route = useRoute();
const timbanganStore = useTimbanganStorage();
const isLoading = ref(false);

onMounted(async () => {
    const resTimbangan = await timbanganStore.getTimbanganById(route.params.id);
    const timbangan = resTimbangan.data.data;

    form.value = {
        kode_timbangan: timbangan.kode_timbangan,
        product_id: timbangan.product_id,
        bobot: timbangan.bobot
    };

    calendarValue.value = timbangan.tanggal ? new Date(timbangan.tanggal) : null;

    const resProduct = await productStore.getProducts();
    const product = resProduct.data.data;
    idProduct.value = product.map((i) => ({
        ...i,
        label: `${i.kode_product} - ${i.type_product}`
    }));

    selectedProductValue.value = idProduct.value.find((i) => String(i.id_product) === String(timbangan.product_id)) || null;

    if (selectedProductValue.value) {
        form.value.product_id = selectedProductValue.value.kode_product;
    }
});

const form = ref({
    kode_timbangan: '',
    product_id: '',
    bobot: '',
    tanggal: ''
});

const searchProduct = (event) => {
    const query = event.query.toLowerCase();
    productFilteredValue.value = idProduct.value.filter((i) => i.kode_product.toLowerCase().includes(query) || i.nama_product.toLowerCase().includes(query));
};

const onProductSelect = (event) => {
    form.value.product_id = event.value.id_product;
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

const updateTimbangan = async () => {
    try {
        isLoading.value = true;
        const formData = new FormData();
        formData.append('_method', 'PUT');

        Object.entries(form.value).forEach(([key, value]) => {
            formData.append(key, value ?? '');
        });

        for (let pair of formData.entries()) {
            console.log(pair[0], pair[1]);
        }

        const response = await timbanganStore.updateTimbangan(route.params.id, formData);
        await nextTick();

        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: response.data.message,
            life: 3000
        });

        setTimeout(() => {
            router.push('/timbangan');
        }, 500);
    } catch (error) {
        console.log('TESTING:', error);
        const messages = Object.values(error.response.data.message || {})
            .flat()
            .join('');

        //toast ketika gagal
        toast.add({
            severity: 'error',
            summary: 'Validation Error',
            detail: messages,
            life: 4000
        });
    } finally {
        isLoading.value = false;
    }
};
</script>
<template>
    <Fluid>
        <form>
            <div class="flex mt-8">
                <div class="card flex flex-col gap-4 w-full">
                    <div class="font-semibold text-xl">Tambah Data Timbangan</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="kode_timbangan">Kode Timbangan</label>
                            <InputText id="kode_timbangan" v-model="form.kode_timbangan" disabled />
                        </div>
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
                    <Button label="Simpan Data Timbangan" icon="pi pi-save" class="mr-2 mb-2" type="button" @click="updateTimbangan"></Button>
                    <Button label="Cancel" icon="pi pi-times" class="mr-2 mb-2" severity="danger" type="reset"></Button>
                </div>
            </div>
        </form>
    </Fluid>

    <!-- LOADING OVERLAY -->
    <div v-if="isLoading" class="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div class="flex flex-col items-center gap-4">
            <ProgressSpinner strokeWidth="4" animationDuration=".8s" style="width: 60px; height: 60px" />
            <span class="text-white font-medium text-sm"> Menyimpan data edit timbangan... </span>
        </div>
    </div>
</template>
