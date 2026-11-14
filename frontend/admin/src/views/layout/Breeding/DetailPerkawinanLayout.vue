<script setup>
import { useBreedingStore } from '@/service/stores/perkawinanStorage';
import ProgressSpinner from 'primevue/progressspinner';
import { useToast } from 'primevue/usetoast';
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const toast = useToast();
const breedingStore = useBreedingStore();
const breeding = ref(null);

const getBreedingDetail = async () => {
    try {
        const kode = route.params.kode_breeding;
        const res = await breedingStore.getBreedingbyId(kode);
        breeding.value = res.data.data;
    } catch {
        toast.add({ severity: 'error', summary: 'Error', detail: 'Gagal memuat data breeding', life: 3000 });
    }
};

const formatDate = (date) => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
};

const statusPillClass = (status) => {
    if (status === 'Berhasil' || status === 'Positif') return 'bg-green-50 text-green-700 border border-green-200';
    if (status === 'Gagal') return 'bg-red-50 text-red-700 border border-red-200';
    return 'bg-yellow-50 text-yellow-700 border border-yellow-200';
};

const dotClass = (type) => {
    if (type === 'birth') return 'bg-green-50';
    if (type === 'check') return 'bg-blue-50';
    return 'bg-violet-50';
};

const totalAnak = computed(() => breeding.value?.birth?.reduce((acc, b) => acc + (b.offspring_count || 0), 0) ?? 0);

const timelineData = computed(() => {
    if (!breeding.value) return [];

    const events = [
        {
            type: 'breed',
            icon: '💉',
            title: 'Breeding (PKB)',
            date: formatDate(breeding.value.tanggal_pkb),
            desc: breeding.value.notes || 'Tidak ada catatan',
            status: null
        }
    ];

    breeding.value.pregnant?.forEach((p) => {
        events.push({
            type: 'check',
            icon: '🔬',
            title: 'Pemeriksaan Kehamilan',
            date: formatDate(p.check_date),
            desc: p.notes || '-',
            status: p.status
        });
    });

    breeding.value.birth?.forEach((b) => {
        events.push({
            type: 'birth',
            icon: '🐣',
            title: 'Kelahiran',
            date: formatDate(b.birth_date),
            desc: `Jumlah anak: ${b.offspring_count} ekor`,
            status: null
        });
    });

    return events.reverse();
});

onMounted(getBreedingDetail);
</script>

<template>
    <!-- LOADING -->
    <div v-if="!breeding" class="flex items-center justify-center h-screen">
        <ProgressSpinner />
    </div>

    <!-- PAGE -->
    <div v-else class="min-h-screen bg-gray-50 p-6 font-sans">
        <!-- ── HEADER ── -->
        <div class="flex items-start justify-between flex-wrap gap-4 mb-6">
            <div>
                <div class="flex items-center gap-2 text-md tracking-widest uppercase text-gray-400 mb-1">
                    <span class="inline-block w-2 h-2 rounded-full bg-green-500 shadow-[0_0_0_3px_rgba(34,197,94,0.2)]"></span>
                    {{ breeding.kode_breeding }}
                </div>
                <h1 class="text-4xl font-light tracking-tight text-gray-800 leading-tight">Detail Breeding</h1>
            </div>
            <span class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium" :class="statusPillClass(breeding.status)"> ● {{ breeding.status || 'Dalam Proses' }} </span>
        </div>

        <!-- ── STATS ── -->
        <div class="grid grid-cols-3 gap-4 mb-5">
            <div class="bg-white rounded-2xl border border-gray-100 p-5">
                <div class="text-4xl font-bold text-gray-800 leading-none mb-1">
                    {{ breeding.pregnant?.length ?? 0 }}
                </div>
                <div class="text-md tracking-widest uppercase text-gray-400">Pemeriksaan</div>
            </div>
            <div class="bg-white rounded-2xl border border-gray-100 p-5">
                <div class="text-4xl font-bold text-gray-800 leading-none mb-1">
                    {{ breeding.birth?.length ?? 0 }}
                </div>
                <div class="text-md tracking-widest uppercase text-gray-400">Kelahiran</div>
            </div>
            <div class="bg-white rounded-2xl border border-gray-100 p-5">
                <div class="text-4xl font-bold text-gray-800 leading-none mb-1">{{ totalAnak }}</div>
                <div class="text-md tracking-widest uppercase text-gray-400">Total Anak</div>
            </div>
        </div>

        <!-- ── INFO + ANIMALS ── -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-5">
            <!-- Informasi Breeding -->
            <div class="bg-white rounded-2xl border border-gray-100 p-6 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:bg-linear-to-r before:from-green-400 before:to-green-600">
                <div class="flex items-center gap-2 text-md tracking-widest uppercase text-black mb-5 font-bold">
                    <span class="w-7 h-7 rounded-lg bg-green-50 flex items-center justify-center text-sm">📋</span>
                    Informasi Breeding
                </div>
                <div class="divide-y divide-gray-50">
                    <div class="flex gap-3 py-3 first:pt-0">
                        <span class="text-md font-medium text-gray-400 w-28 shrink-0 pt-0.5">Tanggal PKB</span>
                        <span class="text-sm text-gray-700">{{ formatDate(breeding.tanggal_pkb) }}</span>
                    </div>
                    <div class="flex gap-3 py-3">
                        <span class="text-md font-medium text-gray-400 w-28 shrink-0 pt-0.5">Status</span>
                        <span class="inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-md font-medium" :class="statusPillClass(breeding.status)">
                            {{ breeding.status || '-' }}
                        </span>
                    </div>
                    <div class="flex gap-3 py-3 last:pb-0">
                        <span class="text-md font-medium text-gray-400 w-28 shrink-0 pt-0.5">Catatan</span>
                        <span class="text-sm text-gray-400 italic">{{ breeding.notes || 'Tidak ada catatan' }}</span>
                    </div>
                </div>
            </div>

            <!-- Animals Column -->
            <div class="flex flex-col gap-4">
                <!-- Betina -->
                <div class="bg-white rounded-2xl border border-gray-100 p-5 flex-1 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:bg-linear-to-r before:from-rose-400 before:to-pink-500">
                    <div class="flex items-center gap-2 text-md tracking-widest uppercase text-black mb-4 font-bold">
                        <span class="w-7 h-7 rounded-lg bg-rose-50 flex items-center justify-center text-sm">♀</span>
                        Indukan
                    </div>
                    <div class="text-2xl font-bold text-gray-800 mb-0.5">
                        {{ breeding.female?.kode_product ?? '-' }}
                    </div>
                    <div class="text-md text-gray-400">{{ breeding.female?.type_product ?? '-' }}</div>
                </div>

                <!-- Pejantan -->
                <div class="bg-white rounded-2xl border border-gray-100 p-5 flex-1 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:bg-linear-to-r before:from-blue-400 before:to-indigo-500">
                    <div class="flex items-center gap-2 text-md tracking-widest uppercase text-black mb-4 font-bold">
                        <span class="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center text-sm">♂</span>
                        Pejantan
                    </div>
                    <div class="text-2xl font-bold text-gray-800 mb-0.5">
                        {{ breeding.male?.kode_product ?? '-' }}
                    </div>
                    <div class="text-md text-gray-400">{{ breeding.male?.type_product ?? '-' }}</div>
                </div>
            </div>
        </div>

        <!-- ── TIMELINE ── -->
        <div class="bg-white rounded-2xl border border-gray-100 p-6 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:bg-linear-to-r before:from-indigo-500 before:via-violet-500 before:to-pink-500">
            <div class="flex items-center gap-2 text-2xl text-black uppercase font-bold mb-6">
                <span class="w-7 h-7 rounded-lg bg-violet-50 flex items-center justify-center text-2xl">⏱</span>
                Timeline Reproduksi
            </div>

            <div class="flex flex-col">
                <div v-for="(event, index) in timelineData" :key="index" class="flex gap-4">
                    <!-- Dot + Line -->
                    <div class="flex flex-col items-center">
                        <div class="w-9 h-9 rounded-full flex items-center justify-center text-base shrink-0 z-10" :class="dotClass(event.type)">
                            {{ event.icon }}
                        </div>
                        <div v-if="index < timelineData.length - 1" class="w-px flex-1 bg-gray-100 mt-1.5 min-h-5"></div>
                    </div>

                    <!-- Content -->
                    <div class="flex-1" :class="{ 'pb-6': index < timelineData.length - 1 }">
                        <div class="text-sm font-medium text-gray-700 mb-0.5">{{ event.title }}</div>
                        <div class="text-md text-gray-400 mb-2">{{ event.date }}</div>
                        <div class="flex items-center flex-wrap gap-2 text-md text-gray-500 bg-gray-50 rounded-xl px-3 py-2.5 leading-relaxed">
                            <span v-if="event.status" class="px-2.5 py-0.5 rounded-full text-md font-medium" :class="statusPillClass(event.status)">
                                {{ event.status }}
                            </span>
                            {{ event.desc }}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
