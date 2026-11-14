<style scoped>
:deep(.flat-upload.p-fileupload) {
    border: none !important;
    padding: 0 !important;
    background: transparent !important;
    box-shadow: none !important;
}

:deep(.flat-upload .p-fileupload-content) {
    border: 1px solid #d1d5db !important;
    border-radius: 6px !important;
    padding: 12px !important;
}

:deep(.flat-upload .p-fileupload-buttonbar) {
    padding: 0 !important;
    border: none !important;
    background: transparent !important;
}

:deep(.flat-upload .p-button) {
    width: 100%;
}
</style>

<script setup>
import { useAuthStore } from '@/service/stores/authStorage';
import { useKandangStore } from '@/service/stores/kandangStorage';
import { useProductStore } from '@/service/stores/productStorage';
import { useToast } from 'primevue/usetoast';
import { computed, nextTick, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const store = useProductStore();
const kandangStore = useKandangStore();
const usersStore = useAuthStore();
const toast = useToast();
const product = ref([]);
const users = ref([]);
const kandangs = ref([]);
const isLoading = ref(false);

//Membaca AutoComplete
const selectedCageValue = ref(null);
const selectedUsersValue = ref(null);
const selectedMotherValue = ref(null);
const selectedFatherValue = ref(null);

//get value dengan array
const cageFilteredValue = ref([]);
const motherFilteredValue = ref([]);
const fatherFilteredValue = ref([]);
const usersFilteredValue = ref([]);

const motherProducts = computed(() => product.value.filter((p) => p.gender === 'female' && p.jenis_product === 'Indukan'));

const fatherProducts = computed(() => product.value.filter((p) => p.gender === 'male' && p.jenis_product === 'Indukan'));

const calendarValue = ref(null);
const photo1Files = ref([]);
const photo2Files = ref([]);
const photo3Files = ref([]);

onMounted(async () => {
    const resProduct = await store.getProducts();
    product.value = resProduct.data.data.map((p) => ({
        ...p,
        label: `${p.kode_product} - ${p.type_product}`,
        id_product: p.id_product
    }));

    const res = await kandangStore.fetchKandangs();
    kandangs.value = res.map((k) => ({
        ...k,
        label: `${k.kode_kandang} - ${k.lokasi}`
    }));

    const resUsers = await usersStore.fetchUsers();
    users.value = resUsers.map((u) => ({
        ...u,
        label: `${u.kode_unik} - ${u.nama_users}`
    }));
});

const searchMother = (event) => {
    const query = event.query.toLowerCase();
    motherFilteredValue.value = motherProducts.value.filter((p) => p.label.toLowerCase().includes(query));
};

const searchFather = (event) => {
    const query = event.query.toLowerCase();
    fatherFilteredValue.value = fatherProducts.value.filter((p) => p.label.toLowerCase().includes(query));
};

const searchKandang = (event) => {
    const query = event.query.toLowerCase();
    cageFilteredValue.value = kandangs.value.filter((k) => k.label.toLowerCase().includes(query));
};

const searchUsers = (event) => {
    const query = event.query.toLowerCase();
    usersFilteredValue.value = users.value.filter((u) => u.label.toLowerCase().includes(query));
};

const onSelectPhoto1 = (event) => {
    photo1Files.value = event.files;
};

const onSelectPhoto2 = (event) => {
    photo2Files.value = event.files;
};

const onSelectPhoto3 = (event) => {
    photo3Files.value = event.files;
};

//Helper string to integer
const toInteger = (val) => {
    if (!val) return null;
    return parseInt(val.replace(/\./g, ''), 10);
};

if (photo1Files.value.length) {
    formData.append('photo1', photo1Files.value[0]);
}

if (photo2Files.value.length) {
    formData.append('photo2', photo2Files.value[0]);
}

if (photo3Files.value.length) {
    formData.append('photo3', photo3Files.value[0]);
}

const onFatherSelect = (e) => {
    form.value.father_id = e.value.kode_unik;
};

const onMotherSelect = (e) => {
    form.value.mother_id = e.value.kode_unik;
};

const onKandangSelect = (e) => {
    form.value.kandang_id = e.value.kode_kandang;
};

const onUsersSelect = (e) => {
    form.value.investor_id = e.value.id_users;
};

watch(selectedMotherValue, (val) => {
    form.value.mother_id = val?.id_product ?? null;
});

watch(selectedFatherValue, (val) => {
    form.value.father_id = val?.id_product ?? null;
});

watch(calendarValue, (val) => {
    if (!val) {
        form.value.birth_date = null;
        return;
    }

    const yyyy = val.getFullYear();
    const mm = String(val.getMonth() + 1).padStart(2, '0');
    const dd = String(val.getDate()).padStart(2, '0');

    form.value.birth_date = `${yyyy}-${mm}-${dd}`;
});

const dropdownItems = [
    { name: 'Terjual', value: 'Terjual' },
    { name: 'Hidup', value: 'Hidup' },
    { name: 'Mati', code: 'Mati' }
];

const dropdownJenis = [
    { name: 'Domba Garut', value: 'Domba Garut' },
    { name: 'Domba Priangan', value: 'Domba Priangan' },
    { name: 'Domba Texel', value: 'Domba Texel' },
    { name: 'Domba Merino', value: 'Domba Merino' }
];

const dropdownGender = [
    { name: 'Jantan', value: 'male' },
    { name: 'Betina', value: 'female' }
];

const formatRupiah = (value) => {
    if (!value) return '';

    value = value.toString().replace(/[^,\d]/g, '');
    return value.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
};

const onHargaBeliInput = () => {
    form.value.harga_beli = formatRupiah(form.value.harga_beli);
};

const onHargaJualInput = () => {
    form.value.harga_jual = formatRupiah(form.value.harga_jual);
};

const onBobotInput = () => {
    const raw = form.value.bobotDisplay.replace(/[^,\d]/g, '');
    form.value.bobot = raw ? parseInt(raw) : null;
    form.value.bobotDisplay = raw ? `${raw} Kg` : '';
};

//Form Data
const form = ref({
    kode_product: '',
    jenis_product: 'Anakan',
    type_product: '',
    gender: '',
    birth_date: '',
    bobot: null,
    bobotDisplay: '',
    harga_beli: '',
    harga_jual: '',
    photo1: null,
    photo2: null,
    photo3: null,
    status: '',
    mother_id: null,
    father_id: null,
    kandang_id: null,
    investor_id: null
});

const addProduct = async () => {
    isLoading.value = true;
    try {
        //membuat form data
        const formData = new FormData();

        //keys to ignore
        const ignoreKeys = ['photo1', 'photo2', 'photo3'];

        //append form fields
        Object.entries(form.value).forEach(([key, value]) => {
            if (value === null || value === '') return;
            if (ignoreKeys.includes(key)) return;

            if (key === 'harga_beli' || key === 'harga_jual') {
                formData.append(key, toInteger(value));
            } else {
                formData.append(key, value);
            }
        });

        //append photo files
        if (photo1Files.value.length) formData.append('photo1', photo1Files.value[0]);
        if (photo2Files.value.length) formData.append('photo2', photo2Files.value[0]);
        if (photo3Files.value.length) formData.append('photo3', photo3Files.value[0]);

        //memanggil store addProduct
        await store.addProduct(formData);
        await nextTick();

        //toast ketika sukses
        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Product added successfully',
            life: 3000
        });

        setTimeout(() => {
            router.push('/products');
        }, 500);
    } catch (error) {
        console.log('DATA:', error.response.data);

        const messages = Object.values(error.response.data.errors || {})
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

// Untuk form kode_product
const prefix = ref('AQ');
const kodeNumber = ref('');

watch([prefix, kodeNumber], () => {
    form.value.kode_product = `${prefix.value}-${kodeNumber.value}`;
});
</script>

<template>
    <Fluid>
        <form>
            <div class="flex mt-8">
                <div class="card flex flex-col gap-4 w-full">
                    <div class="font-semibold text-xl">Tambah Anakan Domba</div>
                    <div class="flex flex-col gap-4 mt-3">
                        <div class="flex flex-col gap-1">
                            <label for="kode_product">Kode Product</label>

                            <div class="flex gap-2 items-center">
                                <InputText class="w-20 text-center" v-model="prefix" disabled />

                                <span>-</span>

                                <InputText id="kode_product" type="text" placeholder="Input angka saja" v-model="kodeNumber" @input="kodeNumber = kodeNumber.replace(/\D/g, '')" />
                            </div>
                        </div>
                    </div>
                    <div class="flex flex-col gap-4 mt-3">
                        <label for="investor_id">ID Investor</label>
                        <AutoComplete v-model="selectedUsersValue" :suggestions="usersFilteredValue" @item-select="onUsersSelect" forceSelection optionLabel="label" placeholder="Cari Investor (Opsional)" @complete="searchUsers" dropdown="" />
                    </div>
                    <div class="flex flex-col gap-4 mt-3">
                        <div class="flex flex-col gap-2">
                            <label for="mother_id">ID Indukan</label>
                            <AutoComplete v-model="selectedMotherValue" :suggestions="motherFilteredValue" @item-select="onMotherSelect" forceSelection optionLabel="label" placeholder="Cari Indukan" @complete="searchMother" dropdown />
                        </div>
                        <div class="flex flex-col gap-2">
                            <label for="father_id">ID Pejantan</label>
                            <AutoComplete v-model="selectedFatherValue" :suggestions="fatherFilteredValue" @item-select="onFatherSelect" forceSelection optionLabel="label" placeholder="Cari Pejantan" @complete="searchFather" dropdown />
                        </div>
                    </div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="type_product">Jenis Product</label>
                            <Select v-model="form.type_product" :options="dropdownJenis" optionLabel="name" optionValue="value" placeholder="Pilih Jenis Domba" class="w-full"></Select>
                        </div>
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="jenis_product">Kategori</label>
                            <InputText class="w-20 text-center" placeholder="Anakan" disabled />
                        </div>
                    </div>

                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="gender">Jenis Kelamin</label>
                            <Select v-model="form.gender" :options="dropdownGender" optionLabel="name" optionValue="value" placeholder="Select One" class="w-full"></Select>
                        </div>
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="harga_beli">Harga Beli</label>
                            <InputText id="harga_beli" type="text" v-model="form.harga_beli" @input="onHargaBeliInput" />
                        </div>
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="harga_jual">Harga Jual</label>
                            <InputText id="harga_jual" type="text" v-model="form.harga_jual" @input="onHargaJualInput" />
                        </div>
                    </div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="bobot">Bobot</label>
                            <InputText id="bobot" type="text" v-model="form.bobotDisplay" @input="onBobotInput" />
                        </div>

                        <!-- Status -->
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="status">Status</label>
                            <Select id="status" v-model="form.status" :options="dropdownItems" optionLabel="name" optionValue="value" placeholder="Select One" class="w-full"></Select>
                        </div>
                        <div class="flex flex-col gap-2 w-full">
                            <label for="birth_date">Tanggal Lahir</label>
                            <DatePicker :showIcon="true" :showButtonBar="true" v-model="calendarValue" id="birth_date"></DatePicker>
                        </div>
                    </div>
                    <!-- Form Kandang -->
                    <div class="flex flex-col gap-2">
                        <label for="kandang_id">Tempat Kandang</label>
                        <AutoComplete v-model="selectedCageValue" :suggestions="cageFilteredValue" @item-select="onKandangSelect" forceSelection optionLabel="label" placeholder="Cari Kandang" @complete="searchKandang" dropdown />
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

                    <Button label="Simpan Data Product" icon="pi pi-save" class="mr-2 mb-2" type="button" @click="addProduct"></Button>
                    <Button label="Cancel" icon="pi pi-times" class="mr-2 mb-2" severity="danger" type="reset" as="router-link" :to="{ name: 'products' }"></Button>
                </div>
            </div>
        </form>

        <div v-if="isLoading" class="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div class="flex flex-col items-center gap-4">
                <ProgressSpinner strokeWidth="4" animationDuration=".8s" style="width: 60px; height: 60px" />
                <span class="text-white font-medium text-sm"> Menyimpan data anakan... </span>
            </div>
        </div>
    </Fluid>
</template>
