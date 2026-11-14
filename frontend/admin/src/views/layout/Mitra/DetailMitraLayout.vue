<script setup>
import { useMitraStore } from '@/service/stores/mitraStorage';
import { onMounted } from 'vue';
import { useRoute } from 'vue-router';

const mitraStore = useMitraStore();
const route = useRoute();

const getDetailbyId = async () => {
    const response = await mitraStore.getMitraById(route.params.kode_unik);
    const data = response.data;
    console.log(data);

    form.value = {
        kode_mitra: data.kode_unik,
        nama_users: data.nama_users,
        pass_users: 'Data tidak ditampilkan alasan keamanan.',
        alamat: data.alamat,
        no_telp: data.no_telp
    };
};
onMounted(getDetailbyId);
</script>
<template>
    <Fluid>
        <form>
            <div class="flex mt-8">
                <div class="card flex flex-col gap-4 w-full">
                    <div class="font-semibold text-xl">Detail Mitra</div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="kode_unik">Kode Kelahiran</label>
                            <InputText id="kode_unik" v-model="form.kode_unik" disabled />
                        </div>
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="nama_users">Nama Mitra</label>
                            <InputText id="nama_users" type="text" v-model="form.nama_users" disabled />
                        </div>
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="pass_users">Password Mitra</label>
                            <InputText id="pass_users" type="text" v-model="form.pass_users" disabled />
                        </div>
                    </div>
                    <div class="flex flex-col md:flex-row gap-4">
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="alamat">Alamat</label>
                            <InputText id="alamat" type="text" v-model="form.alamat" disabled />
                        </div>
                        <div class="flex flex-wrap gap-2 w-full">
                            <label for="no_telp">No Telfon</label>
                            <InputText id="no_telp" type="number" v-model="form.no_telp" disabled />
                        </div>
                    </div>
                </div>
            </div>
        </form>
    </Fluid>
</template>
