<script setup>
import { useKesehatanStore } from '@/service/stores/kesehatanStorage';
import { useProductStore } from '@/service/stores/productStorage';
import { useToast } from 'primevue';
import { nextTick, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const productStore = useProductStore();
const toast = useToast();
const kesehatanStore = useKesehatanStore();
const idKambing = ref([]);
const calendarValue = ref(null);
const photo1Files = ref([]);
const photo2Files = ref([]);
const photo3Files = ref([]);
const isLoading = ref(false);

const selectedProductValue = ref(null);
const productFilteredValue = ref(null);

const searchProduct = (event) => {
    const query = event.query.toLowerCase();
    productFilteredValue.value = idKambing.value.filter((i) => i.kode_product.toLowerCase().includes(query));
};

const dropdownStatus = [
    { name: 'Sehat', value: 'sehat' },
    { name: 'Sakit Berat', value: 'sakit berat' },
    { name: 'Sakit Ringan', value: 'sakit ringan' },
    { name: 'Vaksin', value: 'vaksin' },
    { name: 'Penyembuhan', value: 'penyembuhan' }
];

const onSelectPhoto1 = (event) => {
    photo1Files.value = event.files;
};

const onSelectPhoto2 = (event) => {
    photo2Files.value = event.files;
};

const onSelectPhoto3 = (event) => {
    photo3Files.value = event.files;
};

const onProductSelect = (e) => {
    form.value.product_id = e.value.id_product;
};

const form = ref({
    diagnosa: '',
    check_date: '',
    product_id: '',
    notes: '',
    status_kesehatan: '',
    photo1: null,
    photo2: null,
    photo3: null
});

const addKesehatan = async () => {
    try {
        isLoading.value = true;
        const formData = new FormData();

        if (photo1Files.value.length) formData.append('photo1', photo1Files.value[0]);
        if (photo2Files.value.length) formData.append('photo2', photo2Files.value[0]);
        if (photo3Files.value.length) formData.append('photo3', photo3Files.value[0]);

        Object.entries(form.value).forEach(([key, value]) => {
            if (value === null || value === '') return;
            formData.append(key, value);
        });

        for (let pair of formData.entries()) {
            console.log(pair[0], pair[1]);
        }

        await kesehatanStore.addHealth(formData);
        await nextTick();

        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Data kesehatan added successfully',
            life: 3000
        });

        setTimeout(() => {
            router.push('/kesehatan');
        }, 500);
    } catch (error) {
        const messages = Object.values(error.response || {})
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

watch(calendarValue, (val) => {
    if (!val) {
        form.value.check_date = null;
        return;
    }

    const yyyy = val.getFullYear();
    const mm = String(val.getMonth() + 1).padStart(2, '0');
    const dd = String(val.getDate()).padStart(2, '0');

    form.value.check_date = `${yyyy}-${mm}-${dd}`;
});

onMounted(async () => {
    const getProduct = await productStore.getProducts();
    const response = getProduct.data.data;
    idKambing.value = response.map((u) => ({
        ...u,
        label: `${u.kode_product}`
    }));
});
</script>
<template>
    <Fluid>
        <form>
            <div class="flex mt-8">
                <div class="card flex flex-col gap-4 w-full">
                    <div class="font-semibold text-xl">Tambah Data Kesehatan</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <!-- Form Nama Pemilik -->
                        <div class="flex flex-col gap-2 w-full">
                            <label for="product_id">ID Hewan</label>
                            <AutoComplete v-model="selectedProductValue" :suggestions="productFilteredValue" @item-select="onProductSelect" forceSelection optionLabel="label" placeholder="Search" @complete="searchProduct" dropdown />
                        </div>
                    </div>

                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-col gap-2 w-full">
                            <label for="diagnosa">Judul Diagnosa</label>
                            <InputText id="diagnosa" type="text" v-model="form.diagnosa" />
                        </div>
                        <div class="flex flex-col gap-2 w-full">
                            <label for="check_date">Tanggal Pengecekan Kesehatan</label>
                            <DatePicker :showIcon="true" :showButtonBar="true" v-model="calendarValue" id="check_date"></DatePicker>
                        </div>
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="status_kesehatan">Status</label>
                            <Select v-model="form.status_kesehatan" :options="dropdownStatus" optionLabel="name" optionValue="value" placeholder="Select One" class="w-full"></Select>
                        </div>
                    </div>

                    <!-- Image 1 -->
                    <div class="flex flex-col w-full">
                        <div class="font-semibold text-xl mb-2">Image 1</div>

                        <FileUpload name="photo1" mode="advanced" accept="image/*" :maxFileSize="4000000" :auto="false" :customUpload="true" @select="onSelectPhoto1" class="w-full flat-upload" />
                    </div>
                    <!-- Image 2 -->
                    <div class="flex flex-col w-full">
                        <div class="font-semibold text-xl mb-2">Image 2</div>

                        <FileUpload name="photo2" mode="advanced" accept="image/*" :maxFileSize="4000000" :auto="false" :customUpload="true" @select="onSelectPhoto2" class="w-full flat-upload" />
                    </div>
                    <!-- Image 3 -->
                    <div class="flex flex-col w-full">
                        <div class="font-semibold text-xl mb-2">Image 3</div>

                        <FileUpload name="photo3" mode="advanced" accept="image/*" :maxFileSize="4000000" :auto="false" :customUpload="true" @select="onSelectPhoto3" class="w-full flat-upload" />
                    </div>

                    <div class="font-semibold text-xl">Catatan</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <Textarea placeholder="Masukan catatan..." :autoResize="true" rows="3" cols="30" v-model="form.notes" />
                    </div>
                    <Button label="Simpan Data Kesehatan" icon="pi pi-save" class="mr-2 mb-2" type="button" @click="addKesehatan"></Button>
                    <Button label="Cancel" icon="pi pi-times" class="mr-2 mb-2" severity="danger" type="reset"></Button>
                </div>
            </div>
        </form>
    </Fluid>

    <!-- LOADING OVERLAY -->
    <div v-if="isLoading" class="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div class="flex flex-col items-center gap-4">
            <ProgressSpinner strokeWidth="4" animationDuration=".8s" style="width: 60px; height: 60px" />
            <span class="text-white font-medium text-sm"> Menyimpan data kesehatan... </span>
        </div>
    </div>
</template>
