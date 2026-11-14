<script setup>
import { useBreedingStore } from '@/service/stores/perkawinanStorage';
import { useProductStore } from '@/service/stores/productStorage';
import { useToast } from 'primevue';
import { computed, nextTick, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const toast = useToast();
const idKambing = ref([]);
const breedStore = useBreedingStore();
const productStore = useProductStore();
const calendarValue = ref(null);
const loading = ref(false);

//read autocomplete
const selectedFatherValue = ref(null);
const selectedMotherValue = ref(null);

const fatherFilteredValue = ref(null);
const motherFilteredValue = ref(null);

const motherProducts = computed(() => idKambing.value.filter((p) => p.gender === 'female'));
const fatherProducts = computed(() => idKambing.value.filter((p) => p.gender === 'male'));

const searchFather = (event) => {
    const query = event.query.toLowerCase();
    fatherFilteredValue.value = fatherProducts.value.filter((u) => u.kode_product.toLowerCase().includes(query) || u.type_product.toLowerCase().includes(query));
};

const searchMother = (event) => {
    const query = event.query.toLowerCase();
    motherFilteredValue.value = motherProducts.value.filter((u) => u.kode_product.toLowerCase().includes(query) || u.type_product.toLowerCase().includes(query));
};

const dropdownStatus = [
    { name: 'Proses', value: 'Proses' },
    { name: 'Berhasil', value: 'Berhasil' },
    { name: 'Gagal', value: 'Gagal' }
];

const onMotherSelect = (e) => {
    form.value.female_id = e.value.id_product;
};

const onFatherSelect = (e) => {
    form.value.male_id = e.value.id_product;
};

const form = ref({
    female_id: '',
    male_id: '',
    tanggal_pkb: '',
    status: '',
    notes: ''
});

const addBreeding = async () => {
    loading.value = true;
    try {
        const formData = new FormData();

        Object.entries(form.value).forEach(([key, value]) => {
            if (value === null || value === '') return;
            formData.append(key, value);
        });

        for (let pair of formData.entries()) {
            console.log(pair[0], pair[1]);
        }

        await breedStore.addBreeding(formData);
        await nextTick();

        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Breeding added successfully',
            life: 3000
        });

        setTimeout(() => {
            router.push('/perkawinan');
        }, 500);
    } catch (error) {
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
        loading.value = false;
    }
};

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

onMounted(async () => {
    const getProduct = await productStore.getProducts();
    const response = getProduct.data.data;
    idKambing.value = response.map((u) => ({
        ...u,
        label: `${u.kode_product} - ${u.type_product}`
    }));
});
</script>
<template>
    <Fluid>
        <form>
            <div class="flex mt-8">
                <div class="card flex flex-col gap-4 w-full">
                    <div class="font-semibold text-xl">Tambah Data Breeding</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <!-- Form Nama Pemilik -->
                        <div class="flex flex-col w-full gap-2">
                            <label for="female_id">ID Betina</label>
                            <AutoComplete v-model="selectedMotherValue" :suggestions="motherFilteredValue" @item-select="onMotherSelect" forceSelection optionLabel="label" placeholder="Cari ID Betina" @complete="searchMother" dropdown />
                        </div>
                        <!-- Form Nama Pemilik -->
                        <div class="flex flex-col w-full gap-2">
                            <label for="mother_id">ID Jantan</label>
                            <AutoComplete v-model="selectedFatherValue" :suggestions="fatherFilteredValue" @item-select="onFatherSelect" forceSelection optionLabel="label" placeholder="Cari ID Pejantan" @complete="searchFather" dropdown />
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
                    <Button label="Simpan Data Perkawinan" icon="pi pi-save" class="mr-2 mb-2" type="button" @click="addBreeding"></Button>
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
