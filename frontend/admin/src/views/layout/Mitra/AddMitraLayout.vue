<script setup>
import { useMitraStore } from '@/service/stores/mitraStorage';
import { useToast } from 'primevue/usetoast';
import { nextTick, ref } from 'vue';
import { useRouter } from 'vue-router';

const mitraApi = useMitraStore();
const toast = useToast();
const router = useRouter();
const isLoading = ref(false);

const form = ref({
    nama_users: '',
    alamat: '',
    no_telp: ''
});

const addMitra = async () => {
    try {
        isLoading.value = true;
        const formData = new FormData();

        Object.entries(form.value).forEach(([key, value]) => {
            if (value !== null && value !== '') {
                formData.append(key, value);
            }
        });

        const response = await mitraApi.addMitra(formData);
        console.log('RESPONSE:', response);

        await nextTick();

        toast.add({
            severity: 'success',
            summary: 'Successful',
            detail: 'Mitra added successfully',
            life: 3000
        });

        router.push({ name: 'mitra' });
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
        isLoading.value = false;
    }
};
</script>
<template>
    <!-- LOADING OVERLAY -->
    <div v-if="isLoading" class="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div class="flex flex-col items-center gap-4">
            <ProgressSpinner strokeWidth="4" animationDuration=".8s" style="width: 60px; height: 60px" />
            <span class="text-white font-medium text-sm"> Menyimpan data mitra... </span>
        </div>
    </div>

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
                            <label for="alamat">Alamat</label>
                            <InputText id="alamat" type="text" v-model="form.alamat" />
                        </div>
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="no_telp">No Telfon</label>
                            <InputText id="no_telp" type="number" v-model="form.no_telp" />
                        </div>
                    </div>

                    <Button label="Simpan Data Mitra" icon="pi pi-save" class="mr-2 mb-2" type="button" @click="addMitra" :disabled="isLoading"></Button>
                    <Button label="Cancel" icon="pi pi-times" class="mr-2 mb-2" severity="danger" type="reset" :disabled="isLoading" as="router-link" :to="{ name: 'mitra' }"></Button>
                </div>
            </div>
        </form>
    </Fluid>
</template>
