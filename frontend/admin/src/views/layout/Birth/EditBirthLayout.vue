<script setup>
import { useBirthStorage } from '@/service/stores/birthStorage';
import { useBreedingStore } from '@/service/stores/perkawinanStorage';
import { useToast } from 'primevue';
import { nextTick, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const breedingStore = useBreedingStore();
const toast = useToast();
const birthStore = useBirthStorage();
const idBreeding = ref([]);
const photos = ref([]);
const calendarValue = ref(null);
//Image Preview
const imagePreview = ref(null);
const previewDialog = ref(false);
const previewImage = ref(null);
const loading = ref(false);

const selectedBreedingValue = ref(null);
const breedingFilteredValue = ref(null);

const searchBreeding = (event) => {
    const query = event.query.toLowerCase();
    breedingFilteredValue.value = idBreeding.value.filter((i) => i.kode_breeding.toLowerCase().includes(query));
};

watch(selectedBreedingValue, (val) => {
    form.value.breeding_id = val?.id_breeding ?? null;
});

const form = ref({
    kode_kelahiran: '',
    breeding_id: '',
    birth_date: '',
    offspring_count: '',
    photos: '',
    notes: ''
});

if (photos.value.length) {
    formData.append('photos', photos.value[0]);
}

const onSelectPhotos = (event) => {
    photos.value = event.files;
    imagePreview.value = URL.createObjectURL(event.files[0]);
};

const openPreview = (img) => {
    previewImage.value = img;
    previewDialog.value = true;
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

const updateKelahiran = async () => {
    loading.value = true;
    try {
        const formData = new FormData();
        const ignoreKeys = ['photos'];
        Object.entries(form.value).forEach(([key, value]) => {
            if (ignoreKeys.includes(key)) return;
            formData.append(key, value ?? '');
        });

        if (photos.value.length) formData.append('photos', photos.value[0]);

        for (let pair of formData.entries()) {
            console.log(pair[0], pair[1]);
        }

        await birthStore.updateBirth(route.params.id, formData);
        await nextTick();

        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Edit data kelahiran successfully',
            life: 3000
        });

        setTimeout(() => {
            router.push('/kelahiran');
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
    const editBirth = await birthStore.getBirthbyId(route.params.id);
    const response = editBirth.data.data;

    form.value = {
        ...form.value,
        kode_kelahiran: response.kode_kelahiran,
        breeding_id: response.breeding_id,
        offspring_count: response.offspring_count,
        notes: response.notes
    };
    calendarValue.value = response.birth_date ? new Date(response.birth_date) : null;

    imagePreview.value = response.photos;

    const breeding = await breedingStore.getBreeding();
    const list = breeding.data.data.map((i) => ({
        ...i,
        label: i.kode_breeding
    }));
    breeding.value = list;
    breedingFilteredValue.value = list;

    // set nilai terpilih (UNTUK EDIT)
    selectedBreedingValue.value = list.find((i) => i.id_breeding === response.breeding_id) || null;

    await nextTick();
});
</script>
<template>
    <Fluid>
        <form>
            <div class="flex mt-8">
                <div class="card flex flex-col gap-4 w-full">
                    <div class="font-semibold text-xl">Edit Data Kelahiran</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <!-- Form Nama Pemilik -->
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="kode_kelahiran">Kode Kelahiran</label>
                            <InputText id="kode_kelahiran" v-model="form.kode_kelahiran" disabled />
                        </div>
                        <div class="flex flex-col gap-2 w-full">
                            <label for="breeding_id">ID Perkawinan</label>
                            <AutoComplete v-model="selectedBreedingValue" :suggestions="breedingFilteredValue" forceSelection optionLabel="label" placeholder="Cari ID Perkawinan" @complete="searchBreeding" dropdown />
                        </div>
                    </div>

                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-col gap-2 w-full">
                            <label for="birth_date">Tanggal Lahir</label>
                            <DatePicker :showIcon="true" :showButtonBar="true" v-model="calendarValue" id="birth_date"></DatePicker>
                        </div>

                        <div class="flex flex-col gap-2 w-full">
                            <label for="offspring_count">Jumlah Anakan</label>
                            <InputText id="offspring_count" type="number" v-model="form.offspring_count" />
                        </div>
                    </div>

                    <div class="font-semibold text-xl">Catatan</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <Textarea placeholder="Catatan tentang perkawinan..." :autoResize="true" rows="3" cols="30" v-model="form.notes" />
                    </div>
                    <Button label="Simpan Data Product" icon="pi pi-save" class="mr-2 mb-2" type="button" @click="updateKelahiran"></Button>
                    <Button label="Cancel" icon="pi pi-times" class="mr-2 mb-2" severity="danger" type="reset"></Button>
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

    <Dialog v-model:visible="previewDialog" modal :style="{ width: 'auto' }" :closable="true" dismissableMask>
        <img :src="previewImage" class="max-w-[90vw] max-h-[80vh] object-contain" />
    </Dialog>
</template>
