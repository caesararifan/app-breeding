<script setup>
import { useSupplierStorage } from '@/service/stores/supplierStorage';
import { useToast } from 'primevue';
import { nextTick, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const toast = useToast();
const router = useRouter();
const supplierStore = useSupplierStorage();
const loading = ref(false);

onMounted(async () => {
    const response = await supplierStore.getSupplierById(route.params.id);
    const supplier = response.data.data;

    form.value = {
        kode_supplier: supplier.kode_supplier,
        nama_supplier: supplier.nama_supplier,
        no_supplier: supplier.no_supplier
    };
});

const form = ref({
    nama_supplier: '',
    no_supplier: ''
});

const updateSupplier = async () => {
    loading.value = true;
    try {
        const formData = new FormData();
        formData.append('_method', 'PUT');

        Object.entries(form.value).forEach(([key, value]) => {
            formData.append(key, value ?? '');
        });

        for (let pair of formData.entries()) {
            console.log(pair[0], pair[1]);
        }

        const response = await supplierStore.updateSupplier(route.params.id, formData);
        await nextTick();

        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: response.data.message,
            life: 3000
        });

        setTimeout(() => {
            router.push('/supplier');
        }, 500);
    } catch (error) {
        console.log('TESTING:', error);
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
        loading.value = false;
    }
};
</script>
<template>
    <Fluid>
        <form>
            <div class="flex mt-8">
                <div class="card flex flex-col gap-4 w-full">
                    <div class="font-semibold text-xl">Tambah Data Supplier</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="kode_supplier">Kode Supplier</label>
                            <InputText id="kode_supplier" v-model="form.kode_supplier" disabled />
                        </div>
                        <div class="flex flex-col gap-2 w-full">
                            <label for="nama_supplier">Nama Supplier</label>
                            <InputText id="nama_supplier" type="text" v-model="form.nama_supplier" />
                        </div>
                        <div class="flex flex-col gap-2 w-full">
                            <label for="no_supplier">Nomor Supplier</label>
                            <InputText id="no_supplier" type="number" v-model="form.no_supplier" />
                        </div>
                    </div>
                    <Button label="Simpan Data Supplier" icon="pi pi-save" class="mr-2 mb-2" type="button" @click="updateSupplier"></Button>
                    <Button label="Cancel" icon="pi pi-times" class="mr-2 mb-2" severity="danger" type="reset" as="router-link" :to="{ name: 'supplier' }"></Button>
                </div>
            </div>
        </form>

        <div v-if="loading" class="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div class="flex flex-col items-center gap-4">
                <ProgressSpinner strokeWidth="4" animationDuration=".8s" style="width: 60px; height: 60px" />
                <span class="text-white font-medium text-sm"> Menyimpan data supplier... </span>
            </div>
        </div>
    </Fluid>
</template>
