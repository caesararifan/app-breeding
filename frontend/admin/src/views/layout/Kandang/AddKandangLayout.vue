<script setup>
import { useKandangStore } from '@/service/stores/kandangStorage';
import { useToast } from 'primevue';
import { nextTick, ref } from 'vue';
import { useRouter } from 'vue-router';

const toast = useToast();
const router = useRouter();
const kandangStore = useKandangStore();
const loading = ref(false);

const form = ref({
    nama_kandang: '',
    type_kandang: '',
    // jumlah_kambing: '',
    lokasi: ''
});

const addKandang = async () => {
    loading.value = true;
    try {
        const formData = new FormData();
        Object.entries(form.value).forEach(([key, value]) => {
            if (value === null || value === '') return;
            formData.append(key, value);
        });

        await kandangStore.addKandang(formData);
        await nextTick();

        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Data kandang berhasil di tambahkan',
            life: 3000
        });

        setTimeout(() => {
            router.push('/kandang');
        }, 500);
    } catch (error) {
        toast.add({
            severity: 'error',
            summary: 'Validation Error',
            detail: error.response.message,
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
                    <div class="font-semibold text-xl">Tambah Data Kandang</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-col gap-2 w-full">
                            <label for="nama_kandang">Nama Kandang</label>
                            <InputText id="nama_kandang" type="text" v-model="form.nama_kandang" />
                        </div>
                        <div class="flex flex-col gap-2 w-full">
                            <label for="type_kandang">Type Kandang</label>
                            <InputText id="type_kandang" type="text" v-model="form.type_kandang" />
                        </div>
                        <!-- <div class="flex flex-col gap-2 w-full">
                            <label for="jumlah_kambing">Jumlah Product</label>
                            <InputText id="jumlah_kambing" type="number" v-model="form.jumlah_kambing" />
                        </div> -->
                        <div class="flex flex-col gap-2 w-full">
                            <label for="lokasi">Lokasi</label>
                            <InputText id="lokasi" type="text" v-model="form.lokasi" />
                        </div>
                    </div>
                    <Button label="Simpan Data Kandang" icon="pi pi-save" class="mr-2 mb-2" type="button" @click="addKandang"></Button>
                    <Button label="Cancel" icon="pi pi-times" class="mr-2 mb-2" severity="danger" type="reset" as="router-link" :to="{ name: 'kandang' }"></Button>
                </div>
            </div>
        </form>

        <div v-if="loading" class="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div class="flex flex-col items-center gap-4">
                <ProgressSpinner strokeWidth="4" animationDuration=".8s" style="width: 60px; height: 60px" />
                <span class="text-white font-medium text-sm"> Menyimpan data investasi... </span>
            </div>
        </div>
    </Fluid>
</template>
