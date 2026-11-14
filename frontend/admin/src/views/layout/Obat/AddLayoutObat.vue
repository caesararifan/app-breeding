<script setup>
import { useObatStore } from '@/service/stores/obatStorage';
import { useToast } from 'primevue';
import { nextTick, ref } from 'vue';
import { useRouter } from 'vue-router';

const obatStore = useObatStore();
const router = useRouter();
const toast = useToast();
const loading = ref(false);

const form = ref({
    type_obat: '',
    stock_obat: '',
    isi_obat: '',
    nama_obat: ''
});

const addObat = async () => {
    loading.value = true;
    try {
        const formData = new FormData();
        Object.entries(form.value).forEach(([key, value]) => {
            if (value === null || value === '') return;
            formData.append(key, value);
        });

        await obatStore.addObat(formData);
        await nextTick();
        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Data Obat berhasil di tambahkan',
            life: 3000
        });

        setTimeout(() => {
            router.push('/obat');
        }, 500);
    } catch (error) {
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
        loading.value = false;
    }
};
</script>
<template>
    <Fluid>
        <form>
            <div class="flex mt-8">
                <div class="card flex flex-col gap-4 w-full">
                    <div class="font-semibold text-xl">Tambah Data Obat</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-col gap-2 w-full">
                            <label for="nama_obat">Nama Obat</label>
                            <InputText id="nama_obat" type="text" v-model="form.nama_obat" />
                        </div>
                        <div class="flex flex-col gap-2 w-full">
                            <label for="type_obat">Type Obat</label>
                            <InputText id="type_obat" type="text" v-model="form.type_obat" />
                        </div>
                        <div class="flex flex-col gap-2 w-full">
                            <label for="stock_obat">Stock Obat</label>
                            <InputText id="stock_obat" type="number" v-model="form.stock_obat" />
                        </div>
                        <div class="flex flex-col gap-2 w-full">
                            <label for="isi_obat">Isi Obat</label>
                            <InputText id="isi_obat" type="number" v-model="form.isi_obat" />
                        </div>
                    </div>
                    <Button label="Simpan Data Product" icon="pi pi-save" class="mr-2 mb-2" type="button" @click="addObat"></Button>
                    <Button label="Cancel" icon="pi pi-times" class="mr-2 mb-2" severity="danger" type="reset" as="router-link" :to="{ name: 'obat' }"></Button>
                </div>
            </div>
        </form>
        <div v-if="loading" class="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div class="flex flex-col items-center gap-4">
                <ProgressSpinner strokeWidth="4" animationDuration=".8s" style="width: 60px; height: 60px" />
                <span class="text-white font-medium text-sm"> Menyimpan data obat... </span>
            </div>
        </div>
    </Fluid>
</template>
