<script setup>
import { useProductStore } from '@/service/stores/productStorage';
import { useTransaksiStore } from '@/service/stores/transaksiStorage';
import { useToast } from 'primevue/usetoast';
import { nextTick, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const transaksiStore = useTransaksiStore();
const productStore = useProductStore();
const toast = useToast();
const router = useRouter();
const route = useRoute();
const imagePreview1 = ref(null);

const kodeTransaksi = route.params.kode_transaksi;

const loading = ref(false);
const product = ref([]);
const productFilteredValue = ref([]);
const selectedProductValue = ref(null);
const calendarValue = ref(null);
const photo1Files = ref([]);

const onSelectPhoto1 = (event) => {
    photo1Files.value = event.files;
    imagePreview1.value = URL.createObjectURL(event.files[0]);
};

const form = ref({
    nama_pembeli: '',
    jumlah_nominal: '',
    jumlah_nominal_terbilang: '',
    tanggal_transaksi: '',
    status_pembayaran: 'Terbayar'
});

const productList = ref([]);

const statusOptions = [
    { label: 'Terbayar', value: 'Terbayar' },
    { label: 'Gagal Bayar', value: 'Gagal Bayar' }
];

/* ============================= */
/* LOAD DATA */
/* ============================= */
onMounted(async () => {
    try {
        const res = await transaksiStore.getTransaksiById(kodeTransaksi);
        const data = res.data.data;

        form.value.nama_pembeli = data.nama_pembeli;
        form.value.jumlah_nominal = data.jumlah_nominal;
        form.value.jumlah_nominal_terbilang = data.jumlah_nominal_terbilang;
        form.value.status_pembayaran = data.status_pembayaran;
        form.value.tanggal_transaksi = data.tanggal_transaksi;

        calendarValue.value = new Date(data.tanggal_transaksi);

        imagePreview1.value = data.bukti_pembayaran;

        productList.value = data.item_transaksi.map((i) => ({
            product_id: i.product.kode_product,
            kode_product: i.product.kode_product,
            type_product: i.product.type_product,
            harga_beli: i.harga_beli,
            harga_jual: i.harga_jual,
            bobot: i.bobot
        }));

        const resProduct = await productStore.getProducts();

        product.value = resProduct.data.data
            .filter((i) => i.status === 'Hidup')
            .map((i) => ({
                ...i,
                label: `${i.kode_product} - ${i.type_product}`
            }));
    } catch (err) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Gagal load data',
            life: 3000
        });
    }
});

/* ============================= */
/* DATE WATCH */
/* ============================= */
watch(calendarValue, (val) => {
    if (!val) return;
    const yyyy = val.getFullYear();
    const mm = String(val.getMonth() + 1).padStart(2, '0');
    const dd = String(val.getDate()).padStart(2, '0');
    form.value.tanggal_transaksi = `${yyyy}-${mm}-${dd}`;
});

/* ============================= */
/* SEARCH PRODUCT */
/* ============================= */
const searchProduct = (event) => {
    const query = event.query.toLowerCase();
    productFilteredValue.value = product.value.filter((p) => p.kode_product.toLowerCase().includes(query) || p.type_product.toLowerCase().includes(query));
};

/* ============================= */
/* ADD PRODUCT */
/* ============================= */
const addProductToList = () => {
    if (!selectedProductValue.value) return;

    const exists = productList.value.find((p) => p.product_id === selectedProductValue.value.kode_product);

    if (exists) {
        toast.add({
            severity: 'warn',
            summary: 'Warning',
            detail: 'Product sudah ada',
            life: 3000
        });
        return;
    }

    productList.value.push({
        product_id: selectedProductValue.value.kode_product,
        kode_product: selectedProductValue.value.kode_product,
        type_product: selectedProductValue.value.type_product,
        harga_beli: selectedProductValue.value.harga_beli || 0,
        harga_jual: selectedProductValue.value.harga_jual || 0,
        bobot: selectedProductValue.value.bobot || 0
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
/* UPDATE */
/* ============================= */
const updateTransaksi = async () => {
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

        await transaksiStore.updateTransaksi(kodeTransaksi, formData);

        toast.add({
            severity: 'success',
            summary: 'Berhasil',
            detail: 'Transaksi berhasil diupdate',
            life: 3000
        });

        await nextTick();
        router.push({ name: 'transaksi' });
    } catch (err) {
        console.log(err.response.data);
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Gagal update',
            life: 3000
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

            <Image v-if="imagePreview1" :src="imagePreview1" alt="Photo 1" preview imageClass="w-40 h-40 object-cover rounded mb-2 cursor-pointer" />
            <FileUpload name="bukti_pembayaran" mode="advanced" accept="image/*" :maxFileSize="4000000" :auto="false" :customUpload="true" @select="onSelectPhoto1" class="w-full flat-upload" />
        </div>

        <!-- Add Product -->
        <div class="border rounded-lg p-4 bg-gray-50 space-x-5">
            <div class="font-semibold mb-3">Tambah Product</div>

            <AutoComplete v-model="selectedProductValue" :suggestions="productFilteredValue" optionLabel="label" @complete="searchProduct" dropdown placeholder="Cari Product" />

            <div v-if="selectedProductValue" class="grid grid-cols-3 gap-3 mt-3">
                <InputNumber placeholder="Harga Beli" v-model="selectedProductValue.harga_beli" mode="currency" currency="IDR" locale="id-ID" />
                <InputNumber placeholder="Harga Jual" v-model="selectedProductValue.harga_jual" mode="currency" currency="IDR" locale="id-ID" />
                <InputNumber placeholder="Bobot" v-model="selectedProductValue.bobot" />
            </div>

            <Button label="Tambah ke List" icon="pi pi-plus" class="mt-3" type="button" @click="addProductToList" />
        </div>

        <!-- Table -->
        <DataTable :value="productList" editMode="cell">
            <Column field="kode_product" header="Kode" />
            <Column field="type_product" header="Type" />

            <Column field="harga_beli" header="Harga Beli">
                <template #editor="{ data, field }">
                    <InputNumber v-model="data[field]" />
                </template>
            </Column>

            <Column field="harga_jual" header="Harga Jual">
                <template #editor="{ data, field }">
                    <InputNumber v-model="data[field]" />
                </template>
            </Column>

            <Column field="bobot" header="Bobot">
                <template #editor="{ data, field }">
                    <InputNumber v-model="data[field]" />
                </template>
            </Column>

            <Column header="Aksi">
                <template #body="slotProps">
                    <Button icon="pi pi-trash" severity="danger" text @click="removeProductFromList(slotProps.index)" />
                </template>
            </Column>
        </DataTable>

        <Button label="Update Transaksi" icon="pi pi-save" class="mt-4" @click="updateTransaksi" />
    </div>

    <!-- Loading -->
    <div v-if="loading" class="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div class="flex flex-col items-center gap-4">
            <ProgressSpinner strokeWidth="4" animationDuration=".8s" style="width: 60px; height: 60px" />
            <span class="text-white font-medium text-sm"> Menyimpan perubahan data transaksi... </span>
        </div>
    </div>
</template>
