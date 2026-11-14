<script setup>
import { useInvestStore } from '@/service/stores/investStorage';
import { useProductStore } from '@/service/stores/productStorage';
import { useToast } from 'primevue';
import { nextTick, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

const productStore = useProductStore();
const investStore = useInvestStore();
const toast = useToast();
const router = useRouter();
const invest = ref([]);
const product = ref([]);
const loading = ref(false);

const selectedProductValue = ref(null);
const selectedInvestValue = ref(null);
const investFilteredValue = ref([]);
const productFilteredValue = ref([]);

// Array untuk menyimpan multiple products
const productList = ref([]);

const form = ref({
    investasi_id: ''
});

onMounted(async () => {
    const response = await investStore.getInvestment();

    invest.value = response.data.data.map((i) => ({
        ...i,
        label: `${i.kode_investasi} - ${i.users.nama_users} - ${i.jumlah_inves}`
    }));

    const resProduct = await productStore.getProducts();

    product.value = resProduct.data.data.map((i) => ({
        ...i,
        label: `${i.kode_product} - ${i.type_product}`
    }));
});

const searchInvest = (event) => {
    const query = event.query.toLowerCase();
    investFilteredValue.value = invest.value.filter((inves) => inves.users.nama_users.toLowerCase().includes(query) || inves.kode_investasi.toLowerCase().includes(query) || inves.jumlah_inves.toLowerCase().includes(query));
};

const searchProduct = (event) => {
    const query = event.query.toLowerCase();
    productFilteredValue.value = product.value.filter((product) => product.type_product.toLowerCase().includes(query) || product.kode_product.toLowerCase().includes(query));
};

const onInvesSelect = (i) => {
    form.value.investasi_id = i.value.id_investasi;
};

const formatRupiahForm = (value) => {
    if (!value) return '';
    value = value.toString().replace(/[^,\d]/g, '');
    return value.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
};

const cleanNumber = (value) => {
    return Number(value.replace(/\./g, ''));
};

// Tambah product ke list
const addProductToList = () => {
    if (!selectedProductValue.value || !selectedProductValue.value.jumlah_investasi) {
        toast.add({
            severity: 'warn',
            summary: 'Peringatan',
            detail: 'Pilih product dan masukkan jumlah investasi',
            life: 3000
        });
        return;
    }

    // Cek apakah product sudah ada di list
    const exists = productList.value.find((p) => p.product_id === selectedProductValue.value.id_product);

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
        product_id: selectedProductValue.value.id_product,
        kode_product: selectedProductValue.value.kode_product,
        type_product: selectedProductValue.value.type_product,
        jumlah_investasi: cleanNumber(selectedProductValue.value.jumlah_investasi),
        jumlah_investasi_display: selectedProductValue.value.jumlah_investasi
    });

    // Reset form product
    selectedProductValue.value = null;
};

// Hapus product dari list
const removeProductFromList = (index) => {
    productList.value.splice(index, 1);
};

const addItemInvest = async () => {
    if (!form.value.investasi_id) {
        toast.add({
            severity: 'warn',
            summary: 'Peringatan',
            detail: 'Pilih ID Investasi terlebih dahulu',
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

    loading.value = true;
    try {
        const payload = {
            investasi_id: form.value.investasi_id,
            products: productList.value.map((p) => ({
                product_id: p.product_id,
                jumlah_investasi: p.jumlah_investasi
            }))
        };

        const response = await investStore.addInvestProduct(payload);
        console.log('RESPONSE:', response);
        await nextTick();

        toast.add({
            severity: 'success',
            summary: 'Berhasil',
            detail: `${productList.value.length} product berhasil ditambahkan`,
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

const formatRupiah = (value) =>
    new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(value);
</script>

<template>
    <Fluid>
        <form>
            <div class="flex mt-8">
                <div class="card flex flex-col gap-4 w-full">
                    <div class="font-bold text-2xl">Tambah Investasi</div>

                    <!-- ID Investasi -->
                    <div class="flex flex-col gap-2 w-full">
                        <label for="investasi_id">ID Investasi</label>
                        <AutoComplete v-model="selectedInvestValue" :suggestions="investFilteredValue" @item-select="onInvesSelect" forceSelection optionLabel="label" placeholder="Cari ID Investasi" @complete="searchInvest" dropdown />
                    </div>

                    <!-- Form Tambah Product -->
                    <div class="border rounded-lg p-4 bg-gray-50">
                        <div class="font-semibold mb-3">Tambah Product</div>
                        <div class="flex flex-col md:flex-row gap-4">
                            <div class="flex flex-col gap-2 w-full">
                                <label for="product_id">ID Product</label>
                                <AutoComplete v-model="selectedProductValue" :suggestions="productFilteredValue" forceSelection optionLabel="label" placeholder="Cari ID Product" @complete="searchProduct" dropdown />
                            </div>
                            <div class="flex flex-col gap-2 w-full">
                                <label for="jumlah_investasi">Jumlah Investasi</label>
                                <InputText
                                    v-if="selectedProductValue"
                                    id="jumlah_investasi"
                                    type="text"
                                    v-model="selectedProductValue.jumlah_investasi"
                                    @input="selectedProductValue.jumlah_investasi = formatRupiahForm(selectedProductValue.jumlah_investasi)"
                                    placeholder="0"
                                />
                                <InputText v-else disabled placeholder="Pilih product dahulu" />
                            </div>
                        </div>
                        <Button label="Tambah ke List" icon="pi pi-plus" class="mt-3" type="button" @click="addProductToList" severity="secondary" />
                    </div>

                    <!-- Product List Table -->
                    <div v-if="productList.length > 0" class="border rounded-lg overflow-hidden">
                        <div class="bg-gray-100 p-3 font-semibold">Daftar Product ({{ productList.length }})</div>
                        <div class="overflow-x-auto">
                            <table class="w-full">
                                <thead class="bg-gray-50">
                                    <tr>
                                        <th class="px-4 py-2 text-left">No</th>
                                        <th class="px-4 py-2 text-left">Kode Product</th>
                                        <th class="px-4 py-2 text-left">Type Product</th>
                                        <th class="px-4 py-2 text-left">Jumlah Investasi</th>
                                        <th class="px-4 py-2 text-center">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="(item, index) in productList" :key="index" class="border-t hover:bg-gray-50">
                                        <td class="px-4 py-2">{{ index + 1 }}</td>
                                        <td class="px-4 py-2">{{ item.kode_product }}</td>
                                        <td class="px-4 py-2">{{ item.type_product }}</td>
                                        <td class="px-4 py-2">{{ formatRupiah(item.jumlah_investasi) }}</td>
                                        <td class="px-4 py-2 text-center">
                                            <Button icon="pi pi-trash" severity="danger" size="small" text @click="removeProductFromList(index)" />
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Action Buttons -->
                    <div class="flex gap-2">
                        <Button label="Simpan Data Investasi" icon="pi pi-save" type="button" @click="addItemInvest" :disabled="productList.length === 0" />
                        <Button label="Cancel" icon="pi pi-times" severity="danger" type="reset" as="router-link" :to="{ name: 'investment' }" />
                    </div>
                </div>
            </div>
        </form>

        <div v-if="loading" class="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div class="flex flex-col items-center gap-4">
                <ProgressSpinner strokeWidth="4" animationDuration=".8s" style="width: 60px; height: 60px" />
                <span class="text-white font-medium text-sm"> Menyimpan data item investasi... </span>
            </div>
        </div>
    </Fluid>
</template>
