<script setup>
import { useBreedingStore } from '@/service/stores/perkawinanStorage';
import { useProductStore } from '@/service/stores/productStorage';
import { useToast } from 'primevue';
import { nextTick, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const router = useRouter();
const toast = useToast();
const route = useRoute();
const breedingStore = useBreedingStore();
const idKambing = ref([]);
const productStore = useProductStore();
const product = ref([]);
const calendarValue = ref(null);
const photo1Files = ref([]);
const photo2Files = ref([]);
const photo3Files = ref([]);
const loading = ref(false);

//Image Preview
const imagePreview1 = ref(null);
const imagePreview2 = ref(null);
const imagePreview3 = ref(null);

const selectedFemaleValue = ref(null);
const selectedMaleValue = ref(null);

const fatherFilteredValue = ref(null);
const motherFilteredValue = ref(null);

const searchFather = (event) => {
    const query = event.query.toLowerCase();
    fatherFilteredValue.value = idKambing.value.filter((u) => u.kode_product.toLowerCase().includes(query));
};

const searchMother = (event) => {
    const query = event.query.toLowerCase();
    motherFilteredValue.value = idKambing.value.filter((u) => u.kode_product.toLowerCase().includes(query));
};

watch(selectedFemaleValue, (val) => {
    form.value.female_id = val?.id_product ?? null;
});

watch(selectedMaleValue, (val) => {
    form.value.male_id = val?.id_product ?? null;
});

const dropdownStatus = [
    { name: 'Proses', value: 'Proses' },
    { name: 'Berhasil', value: 'Berhasil' },
    { name: 'Gagal', value: 'Gagal' }
];

const form = ref({
    female_id: '',
    male_id: '',
    tanggal_pkb: '',
    status: '',
    notes: ''
});

watch(calendarValue, (val) => {
    if (!val) {
        form.value.tanggal_pkb = null;
        return;
    }

    const yyyy = val.getFullYear();
    const mm = String(val.getMonth() + 1).padStart(2, '0');
    const dd = String(val.getDate()).padStart(2, '0');

    form.value.tanggal_pkb = `${yyyy}-${mm}-${dd}`;
});

const updateBreeding = async () => {
    loading.value = true;
    try {
        //membuat form data
        const formData = new FormData();
        formData.append('_method', 'PUT');

        //keys to ignore
        const ignoreKeys = ['photo1', 'photo2', 'photo3'];

        //append form fields
        Object.entries(form.value).forEach(([key, value]) => {
            if (ignoreKeys.includes(key)) return;

            if (key === 'harga_beli' || key === 'harga_jual') {
                formData.append(key, toInteger(value) || 0);
            } else {
                formData.append(key, value ?? '');
            }
        });

        //append photo files
        if (photo1Files.value.length) formData.append('photo1', photo1Files.value[0]);
        if (photo2Files.value.length) formData.append('photo2', photo2Files.value[0]);
        if (photo3Files.value.length) formData.append('photo3', photo3Files.value[0]);

        for (let pair of formData.entries()) {
            console.log(pair[0], pair[1]);
        }

        //memanggil store addProduct
        await breedingStore.updateBreeding(route.params.id, formData);
        await nextTick();

        //toast ketika sukses
        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Breeding edit successfully',
            life: 3000
        });

        setTimeout(() => {
            router.push('/perkawinan');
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
        loading.value = false;
    }
};

onMounted(async () => {
    const editBreeding = await breedingStore.getBreedingbyId(route.params.id);
    const data = editBreeding.data.data;
    console.log('DATA EDIT: ', data);

    form.value = {
        female_id: data.female_id,
        male_id: data.male_id,
        tanggal_pkb: data.tanggal_pkb,
        status: data.status,
        notes: data.notes
    };

    calendarValue.value = data.tanggal_pkb ? new Date(data.tanggal_pkb) : null;

    imagePreview1.value = data.photo1;
    imagePreview2.value = data.photo2;
    imagePreview3.value = data.photo3;

    const products = await productStore.getProducts();
    const list = products.data.data.map((u) => ({
        ...u,
        label: u.kode_product
    }));

    product.value = list;

    // 🔥 PENTING
    idKambing.value = list;
    motherFilteredValue.value = list;
    fatherFilteredValue.value = list;

    await nextTick();

    selectedFemaleValue.value = list.find((u) => u.id_product === data.female_id) || null;

    selectedMaleValue.value = list.find((u) => u.id_product === data.male_id) || null;
});
</script>
<template>
    <Fluid>
        <form>
            <div class="flex mt-8">
                <div class="card flex flex-col gap-4 w-full">
                    <div class="font-semibold text-xl">Edit Data Breeding</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <!-- Form Nama Pemilik -->
                        <div class="flex flex-col w-full gap-2">
                            <label for="female_id">ID Betina</label>
                            <AutoComplete v-model="selectedFemaleValue" :suggestions="motherFilteredValue" forceSelection optionLabel="label" placeholder="Cari ID Betina" @complete="searchMother" dropdown />
                        </div>
                        <!-- Form Nama Pemilik -->
                        <div class="flex flex-col w-full gap-2">
                            <label for="mother_id">ID Jantan</label>
                            <AutoComplete v-model="selectedMaleValue" :suggestions="fatherFilteredValue" forceSelection optionLabel="label" placeholder="Cari ID Pejantan" @complete="searchFather" dropdown />
                        </div>
                    </div>

                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-col gap-2 w-full">
                            <label for="tanggal_pkb">Tanggal Awal Breeding</label>
                            <DatePicker :showIcon="true" :showButtonBar="true" v-model="calendarValue" id="birth_date"></DatePicker>
                        </div>

                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="status">Status</label>
                            <Select v-model="form.status" :options="dropdownStatus" optionLabel="name" optionValue="value" placeholder="Select One" class="w-full"></Select>
                        </div>
                    </div>

                    <div class="font-semibold text-xl">Catatan</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <Textarea placeholder="Catatan tentang perkawinan..." :autoResize="true" rows="3" cols="30" v-model="form.notes" />
                    </div>
                    <Button label="Simpan Data Perkawinan" icon="pi pi-save" class="mr-2 mb-2" type="button" @click="updateBreeding"></Button>
                    <Button label="Cancel" icon="pi pi-times" class="mr-2 mb-2" severity="danger" type="reset" as="router-link" :to="{ name: 'perkawinan' }"></Button>
                </div>
            </div>
        </form>

        <div v-if="loading" class="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div class="flex flex-col items-center gap-4">
                <ProgressSpinner strokeWidth="4" animationDuration=".8s" style="width: 60px; height: 60px" />
                <span class="text-white font-medium text-sm"> Menyimpan data perkawinan... </span>
            </div>
        </div>
    </Fluid>
</template>
