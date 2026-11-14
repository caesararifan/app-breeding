<script setup>
import router from '@/router';
import { useMitraStore } from '@/service/stores/mitraStorage';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue';
import { onMounted, ref } from 'vue';

const toast = useToast();
const mitraApi = useMitraStore();

const mitras = ref([]);
const selectedMitra = ref(null);
const productByMitra = ref({});
const deleteMitraDialog = ref(false);
const detailProducts = ref([]);
const expandedRows = ref([]);
const detailMitraDialog = ref(false);
const detailMitra = ref({});
const shareDialog = ref(false);
const selectedShareMitra = ref(null);
const credentialMessage = ref('');

// function share credential login
const openShareDialog = (mitra) => {
    selectedShareMitra.value = mitra;

    credentialMessage.value = `🌿 Selamat Datang di nusaQu 🌿

Terima kasih telah bergabung sebagai Mitra Resmi kami 🤝

Silakan login ke Member Area melalui link berikut:

🔗 https://mitra.breeding.nusaqu.id/login

📱 Nomor HP : ${mitra.no_telp}
🔐 Password : mitranusaqu2026

Demi keamanan, segera ubah password Anda setelah login pertama.

Terima kasih dan selamat berkembang bersama nusaQu 🚀`;

    shareDialog.value = true;
};

const shareToWhatsApp = () => {
    const encodedMessage = encodeURIComponent(credentialMessage.value);
    const phone = selectedShareMitra.value.no_telp.replace(/^0/, '62');

    window.open(`https://wa.me/${phone}?text=${encodedMessage}`, '_blank');
};

const copyToClipboard = async () => {
    await navigator.clipboard.writeText(credentialMessage.value);

    toast.add({
        severity: 'success',
        summary: 'Copied',
        detail: 'Credential berhasil disalin',
        life: 3000
    });
};

const filters = ref({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS }
});

const loadProducts = async (event) => {
    const mitra = event.data;
    const kode_unik = mitra.id_users;

    if (!kode_unik) return;

    if (productByMitra.value[kode_unik]) return;

    const res = await mitraApi.getProductByMitra(kode_unik);
    productByMitra.value[kode_unik] = res.data.data;
    console.log(productByMitra.value);
};

function getStatusLabel(status) {
    switch (status) {
        case 'active':
            return 'active';
        case 'inactive':
            return 'danger';

        default:
            return null;
    }
}

function getStatusProductLabel(status) {
    switch (status) {
        case 'Terjual':
            return 'success';
        case 'Hidup':
            return 'info';
        case 'Mati':
            return 'danger';

        default:
            return null;
    }
}

const openDeleteDialog = (data) => {
    selectedMitra.value = data;
    deleteMitraDialog.value = true;
};

const confirmDelete = async () => {
    try {
        await mitraApi.deleteMitra(selectedMitra.value.kode_unik);

        mitras.value = mitras.value.filter((m) => m.kode_unik !== selectedMitra.value.kode_unik);

        deleteMitraDialog.value = false;
        selectedMitra.value = null;

        toast.add({
            severity: 'success',
            summary: 'Successful',
            detail: 'Mitra Deleted',
            life: 3000
        });
    } catch (error) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: error.response?.data?.message || 'Failed to delete mitra',
            life: 3000
        });
    }
};

const editProduct = (data) => {
    router.push(`/mitra/edit/${data.kode_unik}`);
};

const detailProduct = async (data) => {
    detailMitra.value = data;
    detailMitraDialog.value = true;

    try {
        const res = await mitraApi.getMitraById(data.kode_unik);
        detailProducts.value = res.data ?? [];
    } catch (error) {
        detailProducts.value = [];
    }
};

const getMitra = async () => {
    const response = await mitraApi.getMitra();
    mitras.value = response.data.data;
};

onMounted(getMitra);
</script>

<template>
    <div class="card">
        <Toolbar class="mb-6">
            <template #start>
                <Button label="Tambah Mitra" icon="pi pi-plus" severity="secondary" class="mr-2" as="router-link" :to="{ name: 'addMitra' }" />
            </template>
        </Toolbar>
        <DataTable v-model:expandedRows="expandedRows" :value="mitras" dataKey="kode_unik" tableStyle="min-width: 60rem" @rowExpand="loadProducts" :filters="filters">
            <template #header>
                <div class="flex flex-wrap gap-2 items-center justify-between">
                    <h4 class="m-0">Daftar Mitra</h4>
                    <IconField>
                        <InputIcon>
                            <i class="pi pi-search" />
                        </InputIcon>
                        <InputText v-model="filters['global'].value" placeholder="Search..." />
                    </IconField>
                </div>
            </template>
            <Column expander style="width: 3rem" />
            <Column field="kode_unik" header="Kode Mitra"></Column>
            <Column field="nama_users" header="Nama Mitra"></Column>
            <Column field="alamat" header="Alamat"></Column>
            <Column field="no_telp" header="No Telfon"></Column>
            <Column field="status" header="Status" sortable style="min-width: 8rem">
                <template #body="mitra">
                    <Tag :value="mitra.data.status" :severity="getStatusLabel(mitra.data.status)" />
                </template>
            </Column>
            <Column :exportable="false" style="min-width: 12rem">
                <template #body="mitra">
                    <Button icon="pi pi-eye" outlined rounded severity="info" class="mr-2" @click="detailProduct(mitra.data)" />
                    <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editProduct(mitra.data)" />
                    <Button icon="pi pi-trash" outlined rounded severity="danger" class="mr-2" @click="openDeleteDialog(mitra.data)" />
                    <Button icon="pi pi-share-alt" outlined rounded severity="success" class="mr-2" @click="openShareDialog(mitra.data)" />
                </template>
            </Column>
            <template #expansion="slotProps">
                <div class="p-4">
                    <h5 class="font-semibold mb-3">Produk milik {{ slotProps.data.nama_users }}</h5>

                    <DataTable :value="productByMitra[slotProps.data.id_users] || []" responsiveLayout="scroll" size="small">
                        <Column field="kode_product" header="Kode Produk" />
                        <Column field="jenis_product" header="Jenis Produk" />
                        <Column field="bobot" header="Bobot" />
                        <Column field="status" header="Status">
                            <template #body="slot">
                                <Tag :value="slot.data.status" :severity="getStatusProductLabel(slot.data.status)" />
                            </template>
                        </Column>
                    </DataTable>

                    <div v-if="!productByMitra[slotProps.data.id_users]?.length" class="text-sm text-gray-500 mt-2">Tidak ada produk</div>
                </div>
            </template>
        </DataTable>

        <Dialog v-model:visible="detailMitraDialog" header="Detail Mitra" modal :style="{ width: '400px' }">
            <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div>
                    <label class="font-bold">Kode Mitra</label>
                    <div class="text-muted-color">{{ detailMitra.kode_unik }}</div>
                </div>

                <div>
                    <label class="font-bold">Nama Mitra</label>
                    <div class="text-muted-color">{{ detailMitra.nama_users }}</div>
                </div>

                <div>
                    <label class="font-bold">Alamat</label>
                    <div class="text-muted-color">{{ detailMitra.alamat }}</div>
                </div>

                <div>
                    <label class="font-bold">No Telepon</label>
                    <div class="text-muted-color">{{ detailMitra.no_telp }}</div>
                </div>

                <div>
                    <label class="font-bold">Status</label>
                    <div>
                        <Tag :value="detailMitra.status" :severity="getStatusLabel(detailMitra.status)" class="mt-1" />
                    </div>
                </div>
            </div>
        </Dialog>

        <Dialog v-model:visible="shareDialog" header="Share Credential Login" modal style="width: 500px">
            <div class="mb-3">
                <Textarea v-model="credentialMessage" rows="10" class="w-full" />
            </div>

            <div class="flex gap-2 justify-end">
                <Button label="Salin ke Clipboard" icon="pi pi-copy" severity="secondary" @click="copyToClipboard" />
                <Button label="Share ke WhatsApp" icon="pi pi-whatsapp" severity="success" @click="shareToWhatsApp" />
            </div>
        </Dialog>

        <Dialog v-model:visible="deleteMitraDialog" header="Confirm" modal style="width: 450px">
            <div class="flex items-center gap-3">
                <i class="pi pi-exclamation-triangle text-2xl text-red-500" />
                <span>
                    Yakin ingin menghapus mitra
                    <b>{{ selectedMitra?.nama_users }}</b
                    >?
                </span>
            </div>

            <template #footer>
                <Button label="No" icon="pi pi-times" text @click="deleteMitraDialog = false" />
                <Button label="Yes" icon="pi pi-check" severity="danger" @click="confirmDelete" />
            </template>
        </Dialog>
    </div>
</template>
