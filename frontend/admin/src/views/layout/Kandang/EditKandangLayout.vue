<script setup>
import { useKandangStore } from '@/service/stores/kandangStorage';
import { useToast } from 'primevue';
import { nextTick, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const toast = useToast();
const kandangStore = useKandangStore();
const loading = ref(false);

onMounted(async () => {
    const response = await kandangStore.getKandangById(route.params.id);
    const kandang = response.data.data;

    form.value = {
        kode_kandang: kandang.kode_kandang,
        nama_kandang: kandang.nama_kandang,
        type_kandang: kandang.type_kandang,
        jumlah_kambing: kandang.jumlah_kambing,
        lokasi: kandang.lokasi
    };
});

const form = ref({
    nama_kandang: '',
    type_kandang: '',
    jumlah_kambing: '',
    lokasi: ''
});

const updateKandang = async () => {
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

        const response = await kandangStore.updateKandang(route.params.id, formData);
        await nextTick();

        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: response.data.message,
            life: 3000
        });

        setTimeout(() => {
            router.push('/kandang');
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
                        <div class="flex flex-col gap-2 w-full">
                            <label for="jumlah_kambing">Jumlah Product</label>
                            <InputText id="jumlah_kambing" type="number" v-model="form.jumlah_kambing" />
                        </div>
                        <div class="flex flex-col gap-2 w-full">
                            <label for="lokasi">Lokasi</label>
                            <InputText id="lokasi" type="text" v-model="form.lokasi" />
                        </div>
                    </div>
                    <Button label="Simpan Data Kandang" icon="pi pi-save" class="mr-2 mb-2" type="button" @click="updateKandang"></Button>
                    <Button label="Cancel" icon="pi pi-times" class="mr-2 mb-2" severity="danger" type="reset" as="router-link" :to="{ name: 'kandang' }"></Button>
                </div>
            </div>

            <div v-if="loading" class="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                <div class="flex flex-col items-center gap-4">
                    <ProgressSpinner strokeWidth="4" animationDuration=".8s" style="width: 60px; height: 60px" />
                    <span class="text-white font-medium text-sm"> Menyimpan data investasi... </span>
                </div>
            </div>
        </form>
    </Fluid>
</template>
