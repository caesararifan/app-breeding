<script setup>
import { usePregnantStore } from '@/service/stores/kehamilanStorage';
import { useBreedingStore } from '@/service/stores/perkawinanStorage';
import { useToast } from 'primevue';
import { nextTick, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const breedingStore = useBreedingStore();
const toast = useToast();
const breeding = ref([]);
const pregnantStore = usePregnantStore();
const photos = ref([]);
const selectedBreedingValue = ref(null);
const breedFilteredValue = ref([]);
const calendarValue = ref(null);
const maleCode = ref('');
const femaleCode = ref('');
const loading = ref(false);

onMounted(async () => {
    const response = await pregnantStore.getPregnantById(route.params.id);
    const data = response.data.data;
    console.log(data);

    form.value = {
        kode_kehamilan: data.kode_kehamilan,
        breeding_id: data.breeding_id,
        check_date: data.check_date,
        status: data.status,
        notes: data.notes
    };

    calendarValue.value = data.check_date ? new Date(data.check_date) : null;
    maleCode.value = data.breed.male.kode_product;
    femaleCode.value = data.breed.female.kode_product;

    const resBreed = await breedingStore.getBreeding();
    breeding.value = resBreed.data.data.map((i) => ({
        ...i,
        label: i.kode_breeding
    }));

    selectedBreedingValue.value = breeding.value.find((i) => i.id_breeding === data.breeding_id) || null;

    breedFilteredValue.value = breeding.value;
});

const searchBreeding = (event) => {
    const query = event.query.toLowerCase();
    breedFilteredValue.value = breeding.value.filter((i) => i.label.toLowerCase().includes(query));
};

if (photos.value.length) {
    formData.append('photos', photos.value[0]);
}

const onBreedingSelect = (e) => {
    const selected = e.value;
    form.value.breeding_id = selected.id_breeding;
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

const dropdownStatus = [
    { name: 'Sedang Hamil', value: 'Sedang Hamil' },
    { name: 'Sudah Melahirkan', value: 'Sudah Melahirkan' },
    { name: 'Gagal', value: 'Gagal' }
];

const form = ref({
    kode_kehamilan: '',
    breeding_id: '',
    check_date: '',
    status: '',
    notes: ''
});

const updateBreeding = async () => {
    loading.value = true;
    try {
        const formData = new FormData();
        const ignoreKeys = ['photos'];

        Object.entries(form.value).forEach(([key, value]) => {
            if (ignoreKeys.includes(key)) return;
            formData.append(key, value);
        });

        if (photos.value.length) {
            formData.append('photos', photos.value[0]);
        }

        for (let pair of formData.entries()) {
            console.log(pair[0], pair[1]);
        }

        await pregnantStore.updatePregnant(route.params.id, formData);
        await nextTick();

        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Update successfully',
            life: 3000
        });

        setTimeout(() => {
            router.push('/kehamilan');
        }, 500);
    } catch (error) {
        console.log('DATA:', error.response);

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
        loading.value = false;
    }
};
</script>
<template>
    <Fluid>
        <form>
            <div class="flex mt-8">
                <div class="card flex flex-col gap-4 w-full">
                    <div class="font-semibold text-xl">Tambah Data Kehamilan</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-col gap-2 w-full">
                            <label for="breeding_id">ID Perkawinan</label>
                            <AutoComplete v-model="selectedBreedingValue" :suggestions="breedFilteredValue" @complete="searchBreeding" @item-select="onBreedingSelect" optionLabel="label" placeholder="Search" dropdown disabled="true" />
                        </div>
                        <div class="flex flex-col gap-2 w-full">
                            <label for="male_id">ID Pejantan</label>
                            <InputText id="male_id" type="text" v-model="maleCode" disabled />
                        </div>

                        <div class="flex flex-col gap-2 w-full">
                            <label for="female_id">ID Betina</label>
                            <InputText id="female_id" type="text" v-model="femaleCode" disabled />
                        </div>
                    </div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-col gap-2 w-full">
                            <label for="status">Status</label>
                            <Select id="status" v-model="form.status" :options="dropdownStatus" optionLabel="name" optionValue="value" placeholder="Select One" class="w-full"></Select>
                        </div>
                    </div>
                    <label for="check_date">Tanggal PKB</label>
                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-col gap-2 w-full">
                            <DatePicker :showIcon="true" :showButtonBar="true" v-model="calendarValue" id="check_date"></DatePicker>
                        </div>
                    </div>

                    <div class="font-semibold text-xl">Catatan</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <Textarea placeholder="Catatan tentang perkawinan..." :autoResize="true" rows="3" cols="30" v-model="form.notes" />
                    </div>

                    <Button label="Simpan Data Product" icon="pi pi-save" class="mr-2 mb-2" type="button" @click="updateBreeding"></Button>
                    <Button label="Cancel" icon="pi pi-times" class="mr-2 mb-2" severity="danger" type="reset" as="router-link" :to="{ name: 'kehamilan' }"></Button>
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

    <!--
    <Dialog v-model:visible="previewDialog" modal :style="{ width: 'auto' }" :closable="true" dismissableMask>
        <img :src="previewImage" class="max-w-[90vw] max-h-[80vh] object-contain" />
    </Dialog> -->
</template>
