<script setup>
import { useTransaksiStore } from '@/service/stores/transaksiStorage';
import { useToast } from 'primevue/usetoast';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const toast = useToast();
const transaksiStore = useTransaksiStore();

const kodeTransaksi = route.params.kode_transaksi;

const loading = ref(true);
const transaksi = ref(null);

const formatRupiah = (value) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR'
    }).format(value);
};

const getStatusSeverity = (status) => {
    if (status === 'Terbayar') return 'success';
    if (status === 'Gagal Bayar') return 'danger';
    return 'secondary';
};

onMounted(async () => {
    try {
        const res = await transaksiStore.getTransaksiById(kodeTransaksi);
        transaksi.value = res.data.data;
    } catch (err) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Gagal load detail transaksi',
            life: 3000
        });
    } finally {
        loading.value = false;
    }
});
</script>

<template>
    <div v-if="!loading && transaksi" class="p-4 space-y-6">
        <!-- HEADER -->
        <div class="flex justify-between items-center">
            <div>
                <h2 class="text-2xl font-bold">Detail Transaksi</h2>
                <p class="text-gray-500">{{ transaksi.kode_transaksi }}</p>
            </div>

            <Tag :value="transaksi.status_pembayaran" :severity="getStatusSeverity(transaksi.status_pembayaran)" class="text-sm px-4 py-2" />
        </div>

        <!-- MAIN CARD -->
        <div class="grid md:grid-cols-2 gap-6">
            <!-- INFO -->
            <Card>
                <template #title>Informasi Pembeli</template>
                <template #content>
                    <div class="space-y-3">
                        <div>
                            <div class="text-gray-500 text-sm">Nama Pembeli</div>
                            <div class="font-semibold text-lg">{{ transaksi.nama_pembeli }}</div>
                        </div>

                        <Divider />

                        <div>
                            <div class="text-gray-500 text-sm">Tanggal Transaksi</div>
                            <div class="font-medium">{{ transaksi.tanggal_transaksi }}</div>
                        </div>

                        <Divider />

                        <div>
                            <div class="text-gray-500 text-sm">Jumlah Nominal</div>
                            <div class="text-xl font-bold text-primary">
                                {{ formatRupiah(transaksi.jumlah_nominal) }}
                            </div>
                        </div>

                        <div class="text-sm text-gray-500 italic">
                            {{ transaksi.jumlah_nominal_terbilang }}
                        </div>
                    </div>
                </template>
            </Card>

            <!-- BUKTI PEMBAYARAN -->
            <Card>
                <template #title>Bukti Pembayaran</template>
                <template #content>
                    <Image :src="transaksi.bukti_pembayaran" alt="Bukti Pembayaran" preview imageClass="w-full h-64 object-cover rounded-lg cursor-pointer shadow-md" />
                    <p class="text-xs text-gray-400 mt-2">Klik gambar untuk zoom</p>
                </template>
            </Card>
        </div>

        <!-- TABLE PRODUCT -->
        <Card>
            <template #title>Item Transaksi</template>
            <template #content>
                <DataTable :value="transaksi.item_transaksi" responsiveLayout="scroll" class="p-datatable-sm">
                    <Column field="product.kode_product" header="Kode" />
                    <Column field="product.type_product" header="Type Product" />

                    <Column header="Harga Beli">
                        <template #body="slotProps">
                            {{ formatRupiah(slotProps.data.harga_beli) }}
                        </template>
                    </Column>

                    <Column header="Harga Jual">
                        <template #body="slotProps">
                            {{ formatRupiah(slotProps.data.harga_jual) }}
                        </template>
                    </Column>

                    <Column field="bobot" header="Bobot (Kg)" />
                </DataTable>
            </template>
        </Card>
    </div>

    <!-- LOADING -->
    <div v-else class="flex justify-center items-center h-64">
        <ProgressSpinner />
    </div>
</template>
