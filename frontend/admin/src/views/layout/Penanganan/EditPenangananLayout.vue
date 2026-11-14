<script setup>
import { useKesehatanStore } from '@/service/stores/kesehatanStorage';
import { useObatStore } from '@/service/stores/obatStorage';
import { usePenangananStore } from '@/service/stores/penangananStorage';
import { useToast } from 'primevue';
import { nextTick, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
const route = useRoute();

const obatStore = useObatStore();
const idObat = ref([]);
const kesehatanStore = useKesehatanStore();
const idKesehatan = ref([]);
const router = useRouter();
const toast = useToast();
// const penangananData = ref([]);
const calendarValue = ref(null);
const penangananStore = usePenangananStore();
const obatFilteredValue = ref([]);
const selectedIdKesehatanValue = ref(null);
const isLoading = ref(false);
const kesehatanFilteredValue = ref([]);

onMounted(async () => {
    const resPenanganan = await penangananStore.getPenangananById(route.params.id);
    const penanganan = resPenanganan.data.data;
    console.log(penanganan);

    form.value = {
        kode_penanganan: penanganan.kode_penanganan,
        kesehatan_id: penanganan.kesehatan_id,
        judul_penanganan: penanganan.judul_penanganan,
        catatan_penanganan: penanganan.catatan_penanganan,
        tanggal_penanganan: penanganan.tanggal_penanganan
    };

    items.value = penanganan.items.map((item) => ({
        ...item,
        selectedObatValue: null
    }));

    calendarValue.value = penanganan.tanggal_penanganan ? new Date(penanganan.tanggal_penanganan) : null;

    const kesehatanRes = await kesehatanStore.getHealth();
    idKesehatan.value = kesehatanRes.data.data.map((i) => ({
        ...i,
        label: `${i.kode_kesehatan} - ${i.diagnosa}`
    }));

    selectedIdKesehatanValue.value = idKesehatan.value.find((i) => String(i.id_kesehatan) === String(penanganan.kesehatan_id)) || null;

    if (selectedIdKesehatanValue.value) {
        form.value.kesehatan_id = selectedIdKesehatanValue.value.id_kesehatan;
    }

    const obatRes = await obatStore.getObat();
    idObat.value = obatRes.data.data.map((o) => ({
        ...o,
        label: `${o.kode_obat} - ${o.nama_obat}`
    }));

    items.value.forEach((item) => {
        item.selectedObatValue = idObat.value.find((o) => o.id_obat === item.obat_id) || null;
    });
});

const form = ref({
    kode_penanganan: '',
    kesehatan_id: '',
    judul_penanganan: '',
    catatan_penanganan: '',
    tanggal_penanganan: ''
});

const items = ref([]);

const searchKesehatan = (event) => {
    const query = event.query.toLowerCase();
    kesehatanFilteredValue.value = idKesehatan.value.filter((id) => id.diagnosa.toLowerCase().includes(query) || id.kode_kesehatan.toLowerCase().includes(query));
};

const searchObat = (event) => {
    const query = event.query.toLowerCase();
    obatFilteredValue.value = idObat.value.filter((o) => o.label.toLowerCase().includes(query));
};

const onKesehatanSelect = (e) => {
    form.value.kesehatan_id = e.value.id_kesehatan;
};

watch(calendarValue, (val) => {
    if (!val) {
        form.value.tanggal_penanganan = null;
        return;
    }

    const yyyy = val.getFullYear();
    const mm = String(val.getMonth() + 1).padStart(2, '0');
    const dd = String(val.getDate()).padStart(2, '0');

    form.value.tanggal_penanganan = `${yyyy}-${mm}-${dd}`;
});

const updatePenanganan = async () => {
    try {
        isLoading.value = true;
        const formData = new FormData();
        formData.append('_method', 'PUT');

        Object.entries(form.value).forEach(([key, value]) => {
            formData.append(key, value ?? '');
        });

        formData.append('obat_id', items.value[0].obat_id);
        formData.append('jumlah_terpakai', items.value[0].jumlah_terpakai);

        for (let pair of formData.entries()) {
            console.log(pair[0], pair[1]);
        }

        await penangananStore.updatePenanganan(route.params.id, formData);
        await nextTick();

        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Penanganan edit successfully',
            life: 3000
        });

        setTimeout(() => {
            router.push('/penanganan');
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
        isLoading.value = false;
    }
};
</script>
<template>
    <Fluid>
        <form>
            <div class="flex mt-8">
                <div class="card flex flex-col gap-4 w-full">
                    <div class="font-semibold text-xl">Edit Penanganan</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="kode_penanganan">Kode Penanganan</label>
                            <InputText id="kode_penanganan" v-model="form.kode_penanganan" disabled />
                        </div>

                        <div class="flex flex-col gap-2 w-full">
                            <label for="kesehatan_id">Kode Kesehatan</label>
                            <AutoComplete
                                v-model="selectedIdKesehatanValue"
                                :suggestions="kesehatanFilteredValue"
                                @item-select="onKesehatanSelect"
                                forceSelection
                                optionLabel="label"
                                placeholder="Cari ID Kesehatan"
                                @complete="searchKesehatan"
                                dropdown
                            />
                        </div>

                        <!-- <div class="flex flex-col gap-2 w-full" v-for="(item, index) in items" :key="index">
                            <label for="obat_id">Kode Obat</label>
                            <AutoComplete
                                v-model="item.selectedObatValue"
                                :suggestions="obatFilteredValue"
                                optionLabel="label"
                                forceSelection
                                dropdown
                                placeholder="Cari Obat"
                                @complete="searchObat"
                                @item-select="(e) => (item.obat_id = e.value.kode_obat)"
                            />
                        </div> -->
                    </div>

                    <!-- ITEMS OBAT -->
                    <div class="mt-4">
                        <div class="flex flex-col md:flex-row gap-4" v-for="(item, index) in items" :key="index">
                            <div class="flex flex-col gap-2 w-full">
                                <label>Kode Obat</label>
                                <AutoComplete
                                    v-model="item.selectedObatValue"
                                    :suggestions="obatFilteredValue"
                                    optionLabel="label"
                                    forceSelection
                                    dropdown
                                    placeholder="Cari Obat"
                                    @complete="searchObat"
                                    @item-select="(e) => (item.obat_id = e.value.id_obat)"
                                />
                            </div>

                            <div class="flex flex-col gap-2 w-full">
                                <label>Jumlah Terpakai</label>
                                <InputText type="number" v-model="item.jumlah_terpakai" />
                            </div>
                        </div>

                        <div v-if="items.length === 0" class="text-gray-400">Tidak ada item penanganan</div>
                    </div>

                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="judul_penanganan">Judul Penanganan</label>
                            <InputText id="judul_penanganan" type="text" v-model="form.judul_penanganan" />
                        </div>

                        <div class="flex flex-col gap-2 w-full">
                            <label for="tanggl_penanganan">Tanggal Penanganan</label>
                            <DatePicker :showIcon="true" :showButtonBar="true" v-model="calendarValue" id="tanggal_penanganan"></DatePicker>
                        </div>
                    </div>

                    <div class="font-semibold text-xl">Catatan Penanganan</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <Textarea placeholder="Catatan tentang penanganan..." :autoResize="true" rows="3" cols="30" v-model="form.catatan_penanganan" />
                    </div>

                    <Button label="Simpan Data Penanganan" icon="pi pi-save" class="mr-2 mb-2" type="button" @click="updatePenanganan"></Button>
                    <Button label="Cancel" icon="pi pi-times" class="mr-2 mb-2" severity="danger" type="reset"></Button>
                </div>
            </div>
        </form>
    </Fluid>

    <!-- LOADING OVERLAY -->
    <div v-if="isLoading" class="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div class="flex flex-col items-center gap-4">
            <ProgressSpinner strokeWidth="4" animationDuration=".8s" style="width: 60px; height: 60px" />
            <span class="text-white font-medium text-sm"> Menyimpan data edit penanganan... </span>
        </div>
    </div>
</template>
