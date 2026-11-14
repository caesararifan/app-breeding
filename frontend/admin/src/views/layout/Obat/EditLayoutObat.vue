<script setup>
import { useObatStore } from '@/service/stores/obatStorage';
import { useToast } from 'primevue';
import { nextTick, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const toast = useToast();
const router = useRouter();
const route = useRoute();
const obatStore = useObatStore();
const loading = ref(false);

const form = ref({
    kode_obat: '',
    type_obat: '',
    stock_obat: '',
    isi_obat: '',
    nama_obat: ''
});

const updateObat = async () => {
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

        await obatStore.updateObat(route.params.id, formData);
        await nextTick();

        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Edit data obat successfully',
            life: 3000
        });

        setTimeout(() => {
            router.push('/obat');
        }, 500);
    } catch (error) {
        console.log(error);
        const messages = Object.values(error.response || {})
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

onMounted(async () => {
    const response = await obatStore.getObatById(route.params.id);
    const data = response.data.data;

    form.value = {
        ...form.value,
        kode_obat: data.kode_obat,
        nama_obat: data.nama_obat,
        type_obat: data.type_obat,
        stock_obat: data.stock_obat,
        isi_obat: data.isi_obat
    };

    await nextTick();
});
</script>
<template>
    <Fluid>
        <form>
            <div class="flex mt-8">
                <div class="card flex flex-col gap-4 w-full">
                    <div class="font-semibold text-xl">Edit Data Obat</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="kode_obat">Kode Obat</label>
                            <InputText id="kode_kelahiran" v-model="form.kode_obat" disabled />
                        </div>
                    </div>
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
                    <Button label="Edit data obat" icon="pi pi-save" class="mr-2 mb-2" type="button" @click="updateObat"></Button>
                    <Button label="Cancel" icon="pi pi-times" class="mr-2 mb-2" severity="danger" as="router-link" :to="{ name: 'obat' }"></Button>
                </div>
            </div>
        </form>

        <div v-if="loading" class="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div class="flex flex-col items-center gap-4">
                <ProgressSpinner strokeWidth="4" animationDuration=".8s" style="width: 60px; height: 60px" />
                <span class="text-white font-medium text-sm"> Update data obat... </span>
            </div>
        </div>
    </Fluid>
</template>
