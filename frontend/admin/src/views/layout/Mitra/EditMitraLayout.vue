<script setup>
import { useMitraStore } from '@/service/stores/mitraStorage';
import { useToast } from 'primevue';
import { nextTick, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const toast = useToast();
const mitraApi = useMitraStore();
const router = useRouter();
const route = useRoute();
const isLoading = ref(false);
const form = ref({
    nama_users: '',
    pass_users: '',
    alamat: '',
    no_telp: ''
});

const updateMitra = async () => {
    isLoading.value = true;
    try {
        const formData = new FormData();
        formData.append('_method', 'PUT');

        Object.entries(form.value).forEach(([key, value]) => {
            if (value !== null && value !== '') {
                formData.append(key, value);
            }
        });
        await mitraApi.updateMitra(route.params.kode_unik, formData);
        await nextTick();
        toast.add({
            severity: 'success',
            summary: 'Successful',
            detail: 'Mitra data loaded successfully',
            life: 3000
        });

        setTimeout(() => {
            router.push({ name: 'mitra' });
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
        isLoading.value = false;
    }
};

onMounted(async () => {
    try {
        const kode_unik = route.params.kode_unik;
        if (!kode_unik) {
            throw new Error('Kode unik tidak ditemukan');
        }

        const response = await mitraApi.getMitraById(kode_unik);
        const data = response.data;
        console.log('DATA EDIT: ', data);

        form.value = {
            nama_users: data.nama_users,
            pass_users: data.pass_users,
            alamat: data.alamat,
            no_telp: data.no_telp
        };
    } catch (error) {
        console.error('Error fetching mitra data:', error);

        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Failed to load mitra data',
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
                    <div class="font-semibold text-xl">Tambah Mitra</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="nama_users">Nama Mitra</label>
                            <InputText id="nama_users" type="text" v-model="form.nama_users" />
                        </div>
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="pass_users">Password Mitra</label>
                            <InputText id="pass_users" type="text" v-model="form.pass_users" />
                        </div>
                    </div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="alamat">Alamat</label>
                            <InputText id="alamat" type="text" v-model="form.alamat" />
                        </div>
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="no_telp">No Telfon</label>
                            <InputText id="no_telp" type="number" v-model="form.no_telp" />
                        </div>
                    </div>

                    <Button label="Simpan Data Mitra" icon="pi pi-save" class="mr-2 mb-2" type="button" @click="updateMitra"></Button>
                    <Button label="Cancel" icon="pi pi-times" class="mr-2 mb-2" severity="danger" type="reset" as="router-link" :to="{ name: 'mitra' }"></Button>
                </div>
            </div>
        </form>

        <div v-if="isLoading" class="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div class="flex flex-col items-center gap-4">
                <ProgressSpinner strokeWidth="4" animationDuration=".8s" style="width: 60px; height: 60px" />
                <span class="text-white font-medium text-sm"> Update Data Mitra... </span>
            </div>
        </div>
    </Fluid>
</template>
