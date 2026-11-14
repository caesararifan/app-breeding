<script setup>
import { useKesehatanStore } from '@/service/stores/kesehatanStorage';
import { useProductStore } from '@/service/stores/productStorage';
import { useToast } from 'primevue';
import { nextTick, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const idKambing = ref([]);
const calendarValue = ref(null);
const photo1Files = ref([]);
const photo2Files = ref([]);
const photo3Files = ref([]);
const imagePreview1 = ref(null);
const imagePreview2 = ref(null);
const imagePreview3 = ref(null);
const previewDialog = ref(false);
const previewImage = ref(null);
const productStore = useProductStore();
const toast = useToast();
const kesehatanStore = useKesehatanStore();
const selectedProductValue = ref(null);
const productFilteredValue = ref([]);
const isLoading = ref(false);

const searchProduct = (event) => {
    const query = event.query.toLowerCase();
    productFilteredValue.value = idKambing.value.filter((i) => i.label.toLowerCase().includes(query));
};

watch(selectedProductValue, (val) => {
    form.value.product_id = val?.id_product ?? null;
});

const dropdownStatus = [
    { name: 'Sehat', value: 'sehat' },
    { name: 'Sakit Berat', value: 'sakit berat' },
    { name: 'Sakit Ringan', value: 'sakit ringan' },
    { name: 'Vaksin', value: 'vaksin' },
    { name: 'Penyembuhan', value: 'penyembuhan' }
];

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

if (photo1Files.value.length) {
    formData.append('photo1', photo1Files.value[0]);
}

if (photo2Files.value.length) {
    formData.append('photo2', photo2Files.value[0]);
}

if (photo3Files.value.length) {
    formData.append('photo3', photo3Files.value[0]);
}

//Upload Photo Baru 1
const onSelectPhoto1 = (event) => {
    photo1Files.value = event.files;
    imagePreview1.value = URL.createObjectURL(event.files[0]);
};

//Upload Photo Baru 1
const onSelectPhoto2 = (event) => {
    photo2Files.value = event.files;
    imagePreview2.value = URL.createObjectURL(event.files[0]);
};

//Upload Photo Baru 1
const onSelectPhoto3 = (event) => {
    photo3Files.value = event.files;
    imagePreview3.value = URL.createObjectURL(event.files[0]);
};

//Open dialog image preview
const openPreview = (img) => {
    previewImage.value = img;
    previewDialog.value = true;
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

const updateKesehatan = async () => {
    try {
        isLoading.value = true;
        const formData = new FormData();
        formData.append('_method', 'PUT');
        const ignoreKeys = ['photo1', 'photo2', 'photo3'];

        Object.entries(form.value).forEach(([key, value]) => {
            if (ignoreKeys.includes(key)) return;

            formData.append(key, value ?? '');
        });

        //append photo files
        if (photo1Files.value.length) formData.append('photo1', photo1Files.value[0]);
        if (photo2Files.value.length) formData.append('photo2', photo2Files.value[0]);
        if (photo3Files.value.length) formData.append('photo3', photo3Files.value[0]);

        for (let pair of formData.entries()) {
            console.log(pair[0], pair[1]);
        }

        //memanggil store addProduct
        await kesehatanStore.updateHealth(route.params.id, formData);
        await nextTick();

        //toast ketika sukses
        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Data kesehatan edit successfully',
            life: 3000
        });

        setTimeout(() => {
            router.push('/kesehatan');
        }, 500);
    } catch (error) {
        console.log('DATA:', error);

        const messages = Object.values(error.response || {})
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

onMounted(async () => {
    const editKesehatan = await kesehatanStore.getHealthById(route.params.id);
    const data = editKesehatan.data.data;

    form.value = {
        ...form.value,
        kode_kesehatan: data.kode_kesehatan,
        product_id: data.product_id,
        diagnosa: data.diagnosa,
        notes: data.notes,
        status_kesehatan: data.status_kesehatan
    };

    calendarValue.value = data.check_date ? new Date(data.check_date) : null;

    imagePreview1.value = data.photo1;
    imagePreview2.value = data.photo2;
    imagePreview3.value = data.photo3;

    const product = await productStore.getProducts();
    const list = product.data.data.map((u) => ({
        ...u,
        label: u.kode_product
    }));

    idKambing.value = list;
    await nextTick();
    selectedProductValue.value = list.find((p) => p.id_product === data.product_id) || null;
});
</script>
<template>
    <Fluid>
        <form>
            <div class="flex mt-8">
                <div class="card flex flex-col gap-4 w-full">
                    <div class="font-semibold text-xl">Edit Data Kesehatan</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="kode_kesehatan">Kode Kesehatan</label>
                            <InputText id="kode_kesehatan" v-model="form.kode_kesehatan" disabled />
                        </div>
                        <div class="flex flex-col gap-2 w-full">
                            <label for="product_id">ID Hewan</label>
                            <AutoComplete
                                v-model="selectedProductValue"
                                :suggestions="productFilteredValue"
                                forceSelection
                                optionLabel="label"
                                placeholder="Search"
                                dropdown
                                @complete="searchProduct"
                                @dropdown-click="productFilteredValue = idKambing"
                            />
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
                        <img v-if="imagePreview1" :src="imagePreview1" class="w-40 h-40 object-cover mb-2 rounded cursor-pointer hover:opacity-80 transition" @click="openPreview(imagePreview1)" />

                        <FileUpload name="photo1" mode="advanced" accept="image/*" :maxFileSize="4000000" :auto="false" :customUpload="true" @select="onSelectPhoto1" class="w-full flat-upload" />
                    </div>
                    <!-- Image 2 -->
                    <div class="flex flex-col w-full">
                        <div class="font-semibold text-xl mb-2">Image 2</div>
                        <img v-if="imagePreview2" :src="imagePreview2" class="w-40 h-40 object-cover mb-2 rounded cursor-pointer hover:opacity-80 transition" @click="openPreview(imagePreview2)" />

                        <FileUpload name="photo2" mode="advanced" accept="image/*" :maxFileSize="4000000" :auto="false" :customUpload="true" @select="onSelectPhoto2" class="w-full flat-upload" />
                    </div>
                    <!-- Image 3 -->
                    <div class="flex flex-col w-full">
                        <div class="font-semibold text-xl mb-2">Image 3</div>
                        <img v-if="imagePreview3" :src="imagePreview3" class="w-40 h-40 object-cover mb-2 rounded cursor-pointer hover:opacity-80 transition" @click="openPreview(imagePreview3)" />

                        <FileUpload name="photo3" mode="advanced" accept="image/*" :maxFileSize="4000000" :auto="false" :customUpload="true" @select="onSelectPhoto3" class="w-full flat-upload" />
                    </div>

                    <div class="font-semibold text-xl">Catatan</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <Textarea placeholder="Masukan catatan..." :autoResize="true" rows="3" cols="30" v-model="form.notes" />
                    </div>
                    <Button label="Simpan Data Kesehatan" icon="pi pi-save" class="mr-2 mb-2" type="button" @click="updateKesehatan"></Button>
                    <Button label="Cancel" icon="pi pi-times" class="mr-2 mb-2" severity="danger" type="reset"></Button>
                </div>
            </div>
        </form>
    </Fluid>

    <!-- LOADING OVERLAY -->
    <div v-if="isLoading" class="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div class="flex flex-col items-center gap-4">
            <ProgressSpinner strokeWidth="4" animationDuration=".8s" style="width: 60px; height: 60px" />
            <span class="text-white font-medium text-sm"> Menyimpan data edit kesehatan... </span>
        </div>
    </div>

    <Dialog v-model:visible="previewDialog" modal :style="{ width: 'auto' }" :closable="true" dismissableMask>
        <img :src="previewImage" class="max-w-[90vw] max-h-[80vh] object-contain" />
    </Dialog>
</template>
