<script setup>
import { useAuthStore } from '@/service/stores/authStorage';
import { useInvestStore } from '@/service/stores/investStorage';
import { useToast } from 'primevue';
import { nextTick, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const toast = useToast();
const users = ref([]);
const investStore = useInvestStore();
const authStore = useAuthStore();
const router = useRouter();
const route = useRoute();
const selectedUserValue = ref(null);
const loadingg = ref(false);
const userFilteredValue = ref([]);
const photo1Files = ref([]);
const calendarValue = ref(null);

//Image Preview
const imagePreview1 = ref(null);

const formatRupiah = (value) => {
    if (!value) return '';

    value = value.toString().replace(/[^,\d]/g, '');
    return value.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
};

//Search User with ID
const searchUsers = (event) => {
    const query = event.query.toLowerCase();
    userFilteredValue.value = users.value.filter((user) => user.nama_users.toLowerCase().includes(query) || user.kode_unik.toLowerCase().includes(query));
};

// For user selected in database
const onUserSelect = (e) => {
    form.value.users_id = e.value.kode_unik;
};

const onSelectPhoto1 = (event) => {
    photo1Files.value = event.files;
    imagePreview1.value = URL.createObjectURL(event.files[0]);
};

const form = ref({
    kode_investasi: '',
    users_id: '',
    jumlah_inves: '',
    jumlah_inves_terbilang: '',
    metode_pembayaran: '',
    bukti_pembayaran: '',
    description: '',
    status: '',
    tanggal_investasi: ''
});

watch(calendarValue, (val) => {
    if (!val) {
        form.value.tanggal_investasi = null;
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

const statusItems = [
    { name: 'Diterima', value: 'Diterima' },
    { name: 'Gagal', value: 'Gagal' }
];

const cleanRupiah = (value) => {
    if (!value) return null;
    return parseInt(value.toString().replace(/\./g, ''), 10);
};

const updateInvest = async () => {
    loading.value = true;
    try {
        const formData = new FormData();
        formData.append('_method', 'PUT');

        Object.entries(form.value).forEach(([key, value]) => {
            if (value === null || value === '' || value === undefined) return;

            if (key === 'jumlah_inves') {
                formData.append(key, cleanRupiah(value));
            } else if (key !== 'bukti_pembayaran') {
                formData.append(key, value);
            }
        });

        // kirim file HANYA jika user upload baru
        if (photo1Files.value.length > 0) {
            formData.append('bukti_pembayaran', photo1Files.value[0]);
        }

        await investStore.updateInvest(route.params.id, formData);
        await nextTick();
        toast.add({
            severity: 'success',
            summary: 'Successful',
            detail: 'Mitra data loaded successfully',
            life: 3000
        });

        setTimeout(() => {
            router.push({ name: 'investment' });
        }, 1500);
    } catch (error) {
        console.log('ERROR UPDATE:', error);

        const messages =
            Object.values(error.response?.data?.errors || {})
                .flat()
                .join(', ') || 'Failed to load mitra data';

        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: messages,
            life: 5000
        });
    } finally {
        loading.value = true;
    }
};

onMounted(async () => {
    try {
        const kode_investasi = route.params.id;
        console.log(`Data Route: ${kode_investasi}`);

        if (!kode_investasi) {
            toast.add({
                severity: 'error',
                summary: 'Error',
                detail: 'Failed to load invest edit',
                life: 5000
            });
        }

        const response = await investStore.getInvestbyId(kode_investasi);
        const data = response.data.data;
        console.log('DATA EDOT: ', data);

        form.value = {
            kode_investasi: data.kode_investasi,
            users_id: data.users_id,
            jumlah_inves: formatRupiah(data.jumlah_inves),
            jumlah_inves_terbilang: data.jumlah_inves_terbilang,
            metode_pembayaran: data.metode_pembayaran,
            bukti_pembayaran: data.bukti_pembayaran,
            description: data.description,
            status: data.status,
            tanggal_investasi: ''
        };
        calendarValue.value = data.tanggal_investasi ? new Date(data.tanggal_investasi) : null;

        form.value.tanggal_investasi = data.tanggal_investasi ?? '';

        imagePreview1.value = data.bukti_pembayaran;

        //get users for autocomplete
        const resUser = await authStore.fetchUsers();
        users.value = resUser.map((u) => ({
            ...u,
            label: `${u.kode_unik} - ${u.nama_users}`
        }));
        selectedUserValue.value = users.value.find((u) => String(u.id_users) === String(data.users_id)) || null;

        if (selectedUserValue.value) {
            form.value.users_id = selectedUserValue.value.kode_unik;
        }
        userFilteredValue.value = users.value;
        console.log('USERS:', users.value);
    } catch (error) {
        console.error('Error fetching invest data:', error);
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Failed to load invest edit',
            life: 5000
        });
    }
});
</script>
<template>
    <Fluid>
        <form>
            <div class="flex mt-8">
                <div class="card flex flex-col gap-4 w-full">
                    <div class="font-bold text-2xl">Tambah Investasi</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="kode_investasi">Kode Investasi</label>
                            <InputText id="kode_investasi" v-model="form.kode_investasi" disabled />
                        </div>
                    </div>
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
                            <label for="status">Status</label>
                            <Select id="status" v-model="form.status" :options="statusItems" optionLabel="name" optionValue="value" placeholder="Select One" class="w-full"></Select>
                        </div>
                    </div>

                    <div class="flex flex-col w-full">
                        <div class="font-semibold text-md mb-2">Bukti Pembayaran</div>

                        <img v-if="imagePreview1" :src="imagePreview1" class="w-40 h-40 object-cover rounded mb-2" />
                        <FileUpload name="photo1" mode="advanced" accept="image/*" :maxFileSize="4000000" :auto="false" :customUpload="true" @select="onSelectPhoto1" class="w-full flat-upload" />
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

                    <Button label="Simpan Data Investasi" icon="pi pi-save" class="mr-2 mb-2" type="button" @click="updateInvest"></Button>
                    <Button label="Cancel" icon="pi pi-times" class="mr-2 mb-2" severity="danger" type="reset"></Button>
                </div>
            </div>
        </form>

        <div v-if="isLoading" class="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div class="flex flex-col items-center gap-4">
                <ProgressSpinner strokeWidth="4" animationDuration=".8s" style="width: 60px; height: 60px" />
                <span class="text-white font-medium text-sm"> Update Data Investasi... </span>
            </div>
        </div>
    </Fluid>
</template>
