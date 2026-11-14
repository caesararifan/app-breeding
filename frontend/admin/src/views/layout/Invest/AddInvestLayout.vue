<script setup>
import { useAuthStore } from '@/service/stores/authStorage';
import { useInvestStore } from '@/service/stores/investStorage';
import { useToast } from 'primevue/usetoast';
import { nextTick, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const investStore = useInvestStore();
const toast = useToast();
const router = useRouter();
const users = ref([]);
const calendarValue = ref(null);
const loading = ref(false);

// For Read Bukti Pembayaran Image
const photo1Files = ref([]);
//Read for autocomplete field
const selectedUserValue = ref(null);
//get value dengan array
const userFilteredValue = ref([]);

onMounted(async () => {
    const response = await authStore.fetchUsers();
    users.value = response.map((u) => ({
        ...u,
        label: `${u.kode_unik} - ${u.nama_users}`
    }));
});

//Search User with ID
const searchUsers = (event) => {
    const query = event.query.toLowerCase();
    userFilteredValue.value = users.value.filter((user) => user.nama_users.toLowerCase().includes(query) || user.kode_unik.toLowerCase().includes(query));
};

// For user selected in database
const onUserSelect = (e) => {
    form.value.users_id = e.value.kode_unik;
};

watch(calendarValue, (val) => {
    if (!val) {
        form.value.birth_date = null;
        return;
    }

    const yyyy = val.getFullYear();
    const mm = String(val.getMonth() + 1).padStart(2, '0');
    const dd = String(val.getDate()).padStart(2, '0');

    form.value.tanggal_investasi = `${yyyy}-${mm}-${dd}`;
});

const metodeItems = [
    { name: 'BCA : 6750408956 An Nanang Sugiarto', value: 'BCA : 6750408956 An Nanang Sugiarto' },
    { name: 'BRI : 117301000283563 An Nanang Sugiarto', value: 'BRI : 117301000283563 An Nanang Sugiarto' },
    { name: 'BCA : 7006666646 An Nanang Sugiarto', value: 'BCA : 7006666646 An Nanang Sugiarto' },
    { name: 'BRI : 053801002619307 An PT Nusa Sentosa Indonesia', value: 'BRI : 053801002619307 An PT Nusa Sentosa Indonesia' },
    { name: 'BSI: 7319700409 An PT Nusa Sentosa Indonesia ', value: 'BSI: 7319700409 An PT Nusa Sentosa Indonesia' },
    { name: 'Cash Datang Ke Kandang Nusaqu', value: 'Cash Datang Ke Kandang Nusaqu' },
    { name: 'Lanjutan Dari Tahun Kemarin', value: 'Lanjutan' }
];

const onSelectPhoto1 = (event) => {
    photo1Files.value = event.files;
};

if (photo1Files.value.length) {
    formData.append('bukti_pembayaran', photo1Files.value[0], photo1Files.value[0].name);
}

const form = ref({
    jumlah_inves: '',
    jumlah_inves_terbilang: '',
    metode_pembayaran: '',
    bukti_pembayaran: '',
    description: '',
    status: 'Diterima',
    tanggal_investasi: '',
    users_id: null
});

//Format Rupiah untuk Form
const formatRupiahForm = (value) => {
    if (!value) return '';

    value = value.toString().replace(/[^,\d]/g, '');
    return value.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
};

const onJumlahInvestInput = () => {
    form.value.jumlah_inves = formatRupiahForm(form.value.jumlah_inves);
};

const addInvestment = async () => {
    loading.value = true;
    try {
        const formData = new FormData();

        Object.entries(form.value).forEach(([key, value]) => {
            if (value !== null && value !== '' && key !== 'jumlah_inves') {
                formData.append(key, value);
            }
        });

        formData.append('jumlah_inves', cleanNumber(form.value.jumlah_inves));

        if (photo1Files.value.length) formData.append('bukti_pembayaran', photo1Files.value[0], photo1Files.value[0].name);

        const response = await investStore.addInvestment(formData);
        console.log('RESPONSE:', response);

        await nextTick();

        toast.add({
            severity: 'success',
            summary: 'Successful',
            detail: 'Mitra added successfully',
            life: 3000
        });

        router.push({ name: 'investment' });
    } catch (error) {
        let message = 'Terjadi kesalahan';

        if (error.response?.data?.errors) {
            message = Object.values(error.response.data.errors).flat().join(', ');
        } else if (error.response?.data?.message) {
            message = error.response.data.message;
        } else if (error.message) {
            message = error.message;
        }

        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: message,
            life: 5000
        });

        console.error(error);
    } finally {
        loading.value = false;
    }
};

const cleanNumber = (value) => {
    return Number(value.replace(/\./g, ''));
};
</script>
<template>
    <Fluid>
        <form>
            <div class="flex mt-8">
                <div class="card flex flex-col gap-4 w-full">
                    <div class="font-bold text-2xl">Tambah Investasi</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-col gap-2 w-full">
                            <label for="users_id">Nama Mitra</label>
                            <AutoComplete v-model="selectedUserValue" :suggestions="userFilteredValue" @item-select="onUserSelect" forceSelection optionLabel="label" placeholder="Cari Mitra" @complete="searchUsers" dropdown />
                        </div>
                    </div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="jumlah_inves">Jumlah Investasi</label>
                            <InputText id="jumlah_inves" type="text" v-model="form.jumlah_inves" @input="onJumlahInvestInput" />
                        </div>

                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="jumlah_inves_terbilang">Jumlah Terbilang</label>
                            <InputText id="jumlah_inves_terbilang" type="text" v-model="form.jumlah_inves_terbilang" />
                        </div>
                    </div>

                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="metode_pembayaran">Metode Pembayaran</label>
                            <Select id="metode_pembayaran" v-model="form.metode_pembayaran" :options="metodeItems" optionLabel="name" optionValue="value" placeholder="Select One" class="w-full"></Select>
                        </div>

                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="jenis_product">Status</label>
                            <InputText class="w-20 text-center" placeholder="Diterima" disabled />
                        </div>
                    </div>

                    <div class="flex flex-col w-full">
                        <div class="font-semibold text-md mb-2">Bukti Pembayaran</div>

                        <FileUpload name="bukti_pembayaran" mode="advanced" accept="image/*" :maxFileSize="4000000" :auto="false" :customUpload="true" @select="onSelectPhoto1" class="w-full flat-upload" />
                    </div>

                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-col gap-2 w-full">
                            <label for="tanggal_investasi">Tanggal Investasi</label>
                            <DatePicker :showIcon="true" :showButtonBar="true" v-model="calendarValue" id="tanggal_investasi"></DatePicker>
                        </div>
                    </div>

                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-col gap-2 w-full">
                            <label for="description">Deskripsi</label>
                            <Textarea placeholder="Your Message" :autoResize="true" rows="3" cols="30" v-model="form.description" />
                        </div>
                    </div>

                    <Button :label="loading ? 'Menyimpan...' : 'Simpan Data Investasi'" icon="pi pi-save" class="mr-2 mb-2" type="button" :disabled="loading" :loading="loading" @click="addInvestment" />

                    <Button label="Cancel" icon="pi pi-times" class="mr-2 mb-2" severity="danger" type="reset" :disabled="loading" as="router-link" :to="{ name: 'investment' }" />
                </div>
            </div>
        </form>

        <div v-if="loading" class="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div class="flex flex-col items-center gap-4">
                <ProgressSpinner strokeWidth="4" animationDuration=".8s" style="width: 60px; height: 60px" />
                <span class="text-white font-medium text-sm"> Menyimpan data investasi... </span>
            </div>
        </div>
    </Fluid>
</template>
