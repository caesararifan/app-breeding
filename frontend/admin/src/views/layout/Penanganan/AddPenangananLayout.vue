<script setup>
import { useKesehatanStore } from '@/service/stores/kesehatanStorage';
import { useObatStore } from '@/service/stores/obatStorage';
import { usePenangananStore } from '@/service/stores/penangananStorage';
import { useToast } from 'primevue';

import { nextTick, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const toast = useToast();
const idKesehatan = ref([]);
const calendarValue = ref(null);
const selectedKesehatanValue = ref(null);
const selectedObatValue = ref(null);
const kesehatanFilteredValue = ref(null);
const obatFilteredValue = ref(null);
const kesehatanStore = useKesehatanStore();
const idObat = ref([]);
const penangananStore = usePenangananStore();
const obatStore = useObatStore();
const isLoading = ref(false);

const searchKesehatan = (event) => {
    const query = event.query.toLowerCase();
    kesehatanFilteredValue.value = idKesehatan.value.filter((i) => i.kode_kesehatan.toLowerCase().includes(query));
};

const searchObat = (event) => {
    const query = event.query.toLowerCase();
    obatFilteredValue.value = idObat.value.filter((i) => i.kode_obat.toLowerCase().includes(query));
};

const onKesehatanSelect = (e) => {
    form.value.kesehatan_id = e.value.id_kesehatan;
};

const onObatSelect = (e) => {
    form.value.obat_id = e.value.id_obat;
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

const form = ref({
    kesehatan_id: '',
    judul_penanganan: '',
    catatan_penanganan: '',
    tanggal_penanganan: '',
    obat_id: '',
    jumlah_terpakai: ''
});

const addPenanganan = async () => {
    try {
        isLoading.value = true;
        const formData = new FormData();

        Object.entries(form.value).forEach(([key, value]) => {
            if (value === null || value === '') return;
            formData.append(key, value);
        });

        for (let pair of formData.entries()) {
            console.log(pair[0], pair[1]);
        }

        await penangananStore.addPenanganan(formData);
        await nextTick();

        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Data Penanganan added successfully',
            life: 3000
        });

        setTimeout(() => {
            router.push('/penanganan');
        }, 500);
    } catch (error) {
        console.log(error);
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
        isLoading.value = false;
    }
};

onMounted(async () => {
    const getObat = await obatStore.getObat();
    const responseObat = getObat.data.data;
    idObat.value = responseObat.map((i) => ({
        ...i,
        label: `${i.kode_obat} - ${i.nama_obat}`
    }));

    const getKesehatan = await kesehatanStore.getHealth();
    const response = getKesehatan.data.data;
    console.log(response);
    idKesehatan.value = response.map((i) => ({
        ...i,
        label: `${i.kode_kesehatan} - ${i.diagnosa}`
    }));
});
</script>
<template>
    <Fluid>
        <form>
            <div class="flex">
                <div class="card flex flex-col gap-4 w-full">
                    <div class="font-semibold text-xl">Tambah Data Penanganan</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <!-- Form Nama Pemilik -->
                        <div class="flex flex-col gap-2">
                            <label for="kesehatan_id">ID Kesehatan</label>
                            <AutoComplete
                                v-model="selectedKesehatanValue"
                                :suggestions="kesehatanFilteredValue"
                                @item-select="onKesehatanSelect"
                                forceSelection
                                optionLabel="label"
                                placeholder="Cari ID Kesehatan"
                                @complete="searchKesehatan"
                                dropdown
                            />
                        </div>
                    </div>

                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-col gap-2 w-full">
                            <label for="judul_penanganan">Judul Penanganan</label>
                            <InputText id="judul_penanganan" type="text" v-model="form.judul_penanganan" />
                        </div>
                        <div class="flex flex-col gap-2 w-full">
                            <label for="tanggal_penanganan">Tanggal Penanganan</label>
                            <DatePicker :showIcon="true" :showButtonBar="true" v-model="calendarValue" id="tanggal_penanganan"></DatePicker>
                        </div>
                    </div>

                    <div class="flex flex-col md:flex-row gap-4">
                        <!-- Form Nama Pemilik -->
                        <div class="flex flex-col gap-2 w-full">
                            <label for="obat_id">ID Obat</label>
                            <AutoComplete v-model="selectedObatValue" :suggestions="obatFilteredValue" @item-select="onObatSelect" forceSelection optionLabel="label" placeholder="Cari ID Obat" @complete="searchObat" dropdown />
                        </div>

                        <div class="flex flex-col gap-2 w-full">
                            <label for="jumlah_terpakai">Jumlah Terpakai</label>
                            <InputText id="jumlah_terpakai" type="text" v-model="form.jumlah_terpakai" />
                        </div>
                    </div>

                    <div class="font-semibold text-xl">Catatan Penanganan</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <Textarea placeholder="Catatan tentang perkawinan..." :autoResize="true" rows="3" cols="30" v-model="form.catatan_penanganan" />
                    </div>
                    <Button label="Simpan Data Penanganan" icon="pi pi-save" class="mr-2 mb-2" type="button" @click="addPenanganan"></Button>
                    <Button label="Cancel" icon="pi pi-times" class="mr-2 mb-2" severity="danger" type="reset"></Button>
                </div>
            </div>
        </form>
    </Fluid>

    <!-- LOADING OVERLAY -->
    <div v-if="isLoading" class="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div class="flex flex-col items-center gap-4">
            <ProgressSpinner strokeWidth="4" animationDuration=".8s" style="width: 60px; height: 60px" />
            <span class="text-white font-medium text-sm"> Menyimpan data penanganan... </span>
        </div>
    </div>
</template>
