<script setup>
import { useProductStore } from '@/service/stores/productStorage';
import { useTransaksiStore } from '@/service/stores/transaksiStorage';
import { useToast } from 'primevue/usetoast';
import { nextTick, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';

const transaksiStore = useTransaksiStore();
const productStore = useProductStore();
const toast = useToast();
const router = useRouter();

const loading = ref(false);
const product = ref([]);
const productFilteredValue = ref([]);
const calendarValue = ref(null);
const selectedProductValue = ref(null);
const photo1Files = ref([]);

const onSelectPhoto1 = (event) => {
    photo1Files.value = event.files;
};

const onClearPhoto1 = () => {
    photo1Files.value = [];
};

const statusOptions = ref([
    { label: 'Terbayar', value: 'Terbayar' },
    { label: 'Gagal Bayar', value: 'Gagal Bayar' }
]);

const form = ref({
    nama_pembeli: '',
    jumlah_nominal: '',
    jumlah_nominal_terbilang: '',
    tanggal_transaksi: '',
    status_pembayaran: 'Terbayar',
    bukti_pembayaran: null
});

const productList = ref([]);

watch(calendarValue, (val) => {
    if (!val) {
        form.value.tanggal_transaksi = null;
        return;
    }

    const yyyy = val.getFullYear();
    const mm = String(val.getMonth() + 1).padStart(2, '0');
    const dd = String(val.getDate()).padStart(2, '0');

    form.value.tanggal_transaksi = `${yyyy}-${mm}-${dd}`;
});

/* ============================= */
/* FETCH PRODUCTS */
/* ============================= */
onMounted(async () => {
    const resProduct = await productStore.getProducts();

    product.value = resProduct.data.data
        .filter((i) => i.status === 'Hidup') // filter hanya status Hidup
        .map((i) => ({
            ...i,
            label: `${i.kode_product} - ${i.type_product}`
        }));
});

/* ============================= */
/* SEARCH PRODUCT */
/* ============================= */
const searchProduct = (event) => {
    const query = event.query.toLowerCase();

    productFilteredValue.value = product.value.filter((p) => p.kode_product.toLowerCase().includes(query) || p.type_product.toLowerCase().includes(query));
};

/* ============================= */
/* FORMAT NUMBER */
/* ============================= */
const formatNumber = (value) => {
    if (!value) return '';
    value = value.toString().replace(/\D/g, '');
    return value.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
};

const cleanNumber = (value) => {
    return Number(value.replace(/\./g, ''));
};

/* ============================= */
/* ADD PRODUCT TO LIST */
/* ============================= */
const addProductToList = () => {
    if (!selectedProductValue.value || !selectedProductValue.value.harga_beli || !selectedProductValue.value.harga_jual || !selectedProductValue.value.bobot) {
        toast.add({
            severity: 'warn',
            summary: 'Peringatan',
            detail: 'Lengkapi semua field product',
            life: 3000
        });
        return;
    }

    const exists = productList.value.find((p) => p.product_id === selectedProductValue.value.kode_product);

    if (exists) {
        toast.add({
            severity: 'warn',
            summary: 'Peringatan',
            detail: 'Product sudah ada di list',
            life: 3000
        });
        return;
    }

    productList.value.push({
        product_id: selectedProductValue.value.kode_product,
        kode_product: selectedProductValue.value.kode_product,
        type_product: selectedProductValue.value.type_product,
        harga_beli: cleanNumber(selectedProductValue.value.harga_beli),
        harga_jual: cleanNumber(selectedProductValue.value.harga_jual),
        bobot: selectedProductValue.value.bobot
    });

    selectedProductValue.value = null;
};

/* ============================= */
/* REMOVE PRODUCT */
/* ============================= */
const removeProductFromList = (index) => {
    productList.value.splice(index, 1);
};

/* ============================= */
/* SUBMIT */
/* ============================= */
const saveTransaksi = async () => {
    if (!form.value.nama_pembeli || !form.value.tanggal_transaksi) {
        toast.add({
            severity: 'warn',
            summary: 'Peringatan',
            detail: 'Nama pembeli & tanggal wajib diisi',
            life: 3000
        });
        return;
    }

    if (productList.value.length === 0) {
        toast.add({
            severity: 'warn',
            summary: 'Peringatan',
            detail: 'Tambahkan minimal 1 product',
            life: 3000
        });
        return;
    }

    if (!form.value.status_pembayaran) {
        toast.add({
            severity: 'warn',
            summary: 'Peringatan',
            detail: 'Status pembayaran wajib dipilih',
            life: 3000
        });
        return;
    }

    loading.value = true;

    try {
        const formData = new FormData();

        formData.append('nama_pembeli', form.value.nama_pembeli);
        formData.append('jumlah_nominal', form.value.jumlah_nominal);
        formData.append('jumlah_nominal_terbilang', form.value.jumlah_nominal_terbilang);
        formData.append('tanggal_transaksi', form.value.tanggal_transaksi);
        formData.append('status_pembayaran', form.value.status_pembayaran);
        if (photo1Files.value.length) {
            formData.append('bukti_pembayaran', photo1Files.value[0]);
        }

        productList.value.forEach((p, index) => {
            formData.append(`products[${index}][product_id]`, p.product_id);
            formData.append(`products[${index}][harga_beli]`, p.harga_beli);
            formData.append(`products[${index}][harga_jual]`, p.harga_jual);
            formData.append(`products[${index}][bobot]`, p.bobot);
        });

        await transaksiStore.addTransaksi(formData);

        await nextTick();

        toast.add({
            severity: 'success',
            summary: 'Berhasil',
            detail: 'Transaksi berhasil dibuat',
            life: 3000
        });

        router.push({ name: 'transaksi' });
    } catch (error) {
        let message = 'Terjadi kesalahan';

        if (error.response?.data?.errors) {
            message = Object.values(error.response.data.errors).flat().join(', ');
        } else if (error.response?.data?.message) {
            message = error.response.data.message;
        }

        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: message,
            life: 5000
        });
    } finally {
        loading.value = false;
    }
};
</script>

<template>
    <div class="card flex flex-col gap-4">
        <div class="font-bold text-2xl">Tambah Transaksi</div>

        <!-- Nama Pembeli -->
        <div class="flex flex-col gap-2">
            <label>Nama Pembeli</label>
            <InputText v-model="form.nama_pembeli" />

            <label>Jumlah Pembayaran</label>
            <InputText type="number" class="no-spinner" v-model="form.jumlah_nominal" />
        </div>

        <div class="flex flex-col gap-2">
            <label>Jumlah Pembayaran Terbilang</label>
            <InputText v-model="form.jumlah_nominal_terbilang" placeholder="" />
        </div>

        <!-- Tanggal -->
        <div class="flex flex-col gap-2 w-full">
            <label for="tanggal_transaksi">Tanggal Transaksi</label>
            <DatePicker :showIcon="true" :showButtonBar="true" v-model="calendarValue" id="tanggal_transaksi"></DatePicker>
        </div>

        <!-- Status Pembayaran -->
        <div class="flex flex-col gap-2 w-full">
            <label>Status Pembayaran</label>
            <Dropdown v-model="form.status_pembayaran" :options="statusOptions" optionLabel="label" optionValue="value" placeholder="Pilih Status" />
        </div>

        <!-- Bukti -->
        <div class="flex flex-col w-full">
            <div class="font-semibold text-xl mb-2">Bukti Pembayaran</div>

            <FileUpload name="bukti_pembayaran" mode="advanced" accept="image/*" :maxFileSize="4000000" :auto="false" :customUpload="true" @select="onSelectPhoto1" @clear="onClearPhoto1" class="w-full flat-upload" />
        </div>

        <!-- Add Product -->
        <div class="border rounded-lg p-4 bg-gray-50 space-x-5">
            <div class="font-semibold mb-3">Tambah Product</div>

            <AutoComplete v-model="selectedProductValue" :suggestions="productFilteredValue" optionLabel="label" @complete="searchProduct" dropdown placeholder="Cari Product" />

            <div v-if="selectedProductValue" class="grid grid-cols-3 gap-3 mt-3">
                <InputText placeholder="Harga Beli" v-model="selectedProductValue.harga_beli" @input="selectedProductValue.harga_beli = formatNumber(selectedProductValue.harga_beli)" />
                <InputText placeholder="Harga Jual" v-model="selectedProductValue.harga_jual" @input="selectedProductValue.harga_jual = formatNumber(selectedProductValue.harga_jual)" />
                <InputText type="number" placeholder="Bobot" v-model="selectedProductValue.bobot" />
            </div>

            <Button label="Tambah ke List" icon="pi pi-plus" class="mt-3" type="button" @click="addProductToList" />
        </div>

        <!-- Table -->
        <DataTable :value="productList" v-if="productList.length">
            <Column field="kode_product" header="Kode Product" />
            <Column field="type_product" header="Type Product" />
            <Column field="harga_beli" header="Harga Beli" />
            <Column field="harga_jual" header="Harga Jual" />
            <Column field="bobot" header="Bobot" />
            <Column header="Aksi">
                <template #body="slotProps">
                    <Button icon="pi pi-trash" severity="danger" text @click="removeProductFromList(slotProps.index)" />
                </template>
            </Column>
        </DataTable>

        <!-- Submit -->
        <Button label="Simpan Transaksi" icon="pi pi-save" @click="saveTransaksi" :disabled="productList.length === 0" />
    </div>

    <!-- Loading -->
    <div v-if="loading" class="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div class="flex flex-col items-center gap-4">
            <ProgressSpinner strokeWidth="4" animationDuration=".8s" style="width: 60px; height: 60px" />
            <span class="text-white font-medium text-sm"> Menyimpan data transaksi... </span>
        </div>
    </div>
</template>

<style>
.no-spinner::-webkit-outer-spin-button,
.no-spinner::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
}

.no-spinner {
    -moz-appearance: textfield;
}
</style>
