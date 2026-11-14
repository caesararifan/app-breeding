<script setup>
import { useBirthStorage } from '@/service/stores/birthStorage';
import { useBreedingStore } from '@/service/stores/perkawinanStorage';
import { useProductStore } from '@/service/stores/productStorage';
import { useToast } from 'primevue';
import { onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';

const breedingStore = useBreedingStore();
const router = useRouter();
const toast = useToast();
const birthStore = useBirthStorage();
const photos = ref([]);
const idBreeding = ref([]);
const calendarValue = ref(null);
const selectedBreedingValue = ref(null);
const breedingFilteredValue = ref(null);
const productStore = useProductStore();
const offspringOptions = ref([]);
const offspringFiltered = ref([]);
const loading = ref(false);

const offspringInputs = ref([{ value: null }]);

const searchOffspring = (event) => {
    const query = event.query.toLowerCase();
    offspringFiltered.value = offspringOptions.value.filter((o) => o.kode_product.toLowerCase().includes(query));
};

const addOffspringInput = () => {
    offspringInputs.value.push({ value: null });
};

const removeOffspringInput = (index) => {
    offspringInputs.value.splice(index, 1);
};

const searchBreeding = (event) => {
    const query = event.query.toLowerCase();
    breedingFilteredValue.value = idBreeding.value.filter((i) => i.kode_breeding.toLowerCase().includes(query));
};

const onBreedingSelect = (e) => {
    form.value.breeding_id = e.value.kode_breeding;
};

const onSelectPhoto1 = (event) => {
    photos.value = event.files;
};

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

const form = ref({
    breeding_id: '',
    notes: ''
});

const addBirth = async () => {
    loading.value = true;
    try {
        const formData = new FormData();

        formData.append('breeding_id', form.value.breeding_id);
        if (form.value.notes) {
            formData.append('notes', form.value.notes);
        }

        offspringInputs.value.forEach((item, index) => {
            if (item.value?.kode_product) {
                formData.append(`offspring_codes[${index}]`, item.value.kode_product);
            }
        });

        await birthStore.addBirth(formData);

        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Data kelahiran berhasil ditambahkan',
            life: 3000
        });

        router.push('/kelahiran');
    } catch (error) {
        console.log(error);
        const messages = Object.values(error.response.error || {})
            .flat()
            .join(', ');

        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: messages,
            life: 5000
        });
    } finally {
        loading.value = false;
    }
};

onMounted(async () => {
    const getBreeding = await breedingStore.getBreeding();
    const response = getBreeding.data.data;
    idBreeding.value = response.map((i) => ({
        ...i,
        label: `${i.kode_breeding}`
    }));

    const responseProduct = await productStore.getProducts();
    offspringOptions.value = responseProduct.data.data.map((i) => ({
        ...i,
        label: `${i.kode_product}`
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
                        <div class="flex flex-col gap-2">
                            <label for="breeding_id">ID Perkawinan</label>
                            <AutoComplete v-model="selectedBreedingValue" :suggestions="breedingFilteredValue" @item-select="onBreedingSelect" forceSelection optionLabel="label" placeholder="Cari ID Perkawinan" @complete="searchBreeding" dropdown />
                        </div>
                    </div>

                    <div class="font-semibold text-xl">Catatan</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <Textarea placeholder="Catatan tentang perkawinan..." :autoResize="true" rows="3" cols="30" v-model="form.notes" />
                    </div>

                    <div class="font-semibold text-xl">Data Anakan</div>

                    <div v-for="(item, index) in offspringInputs" :key="index" class="flex gap-2 items-center mb-2">
                        <AutoComplete v-model="item.value" :suggestions="offspringFiltered" optionLabel="label" @complete="searchOffspring" placeholder="Pilih Kode Anak" dropdown class="w-full" />

                        <Button icon="pi pi-trash" severity="danger" v-if="offspringInputs.length > 1" @click="removeOffspringInput(index)" />
                    </div>

                    <Button label="Tambah Anak" icon="pi pi-plus" class="mt-2" severity="info" @click="addOffspringInput" />
                    <Button label="Simpan Data Product" icon="pi pi-save" class="mr-2 mb-2" type="button" @click="addBirth"></Button>
                    <Button label="Cancel" icon="pi pi-times" class="mr-2 mb-2" severity="danger" type="reset" as="router-link" :to="{ name: 'kelahiran' }"></Button>
                </div>
            </div>
        </form>

        <div v-if="loading" class="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div class="flex flex-col items-center gap-4">
                <ProgressSpinner strokeWidth="4" animationDuration=".8s" style="width: 60px; height: 60px" />
                <span class="text-white font-medium text-sm"> Menyimpan data kehamilan... </span>
            </div>
        </div>
    </Fluid>
</template>
