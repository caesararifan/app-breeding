<script setup>
import { usePregnantStore } from '@/service/stores/kehamilanStorage';
import ProgressSpinner from 'primevue/progressspinner';
import { useToast } from 'primevue/usetoast';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const toast = useToast();
const pregnantStore = usePregnantStore();

const pregnant = ref(null);

const getDetail = async () => {
    try {
        const kode = route.params.kode_kehamilan;
        const res = await pregnantStore.getPregnantById(kode);
        pregnant.value = res.data.data;
    } catch {
        toast.add({ severity: 'error', summary: 'Error', detail: 'Gagal memuat data kehamilan', life: 3000 });
    }
};

const formatDate = (date) => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
};

const formatDateTime = (dt) => {
    if (!dt) return '-';
    return new Date(dt).toLocaleString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};

const statusPillClass = (status) => {
    if (!status) return 'bg-gray-100 text-gray-500 border-gray-200';
    const s = status.toLowerCase();
    if (s.includes('berhasil') || s.includes('positif') || s.includes('melahirkan')) return 'bg-green-50 text-green-700 border-green-200';
    if (s.includes('gagal') || s.includes('negatif')) return 'bg-red-50 text-red-700 border-red-200';
    return 'bg-yellow-50 text-yellow-700 border-yellow-200';
};

const timelineDotBg = (type) => {
    if (type === 'birth') return 'bg-green-50';
    if (type === 'check') return 'bg-blue-50';
    if (type === 'breed') return 'bg-violet-50';
    return 'bg-gray-100';
};

onMounted(getDetail);
</script>

<template>
    <!-- LOADING -->
    <div v-if="!pregnant" class="flex items-center justify-center h-screen">
        <ProgressSpinner />
    </div>

    <!-- PAGE -->
    <div v-else class="min-h-screen bg-gray-50 p-6 font-sans">
        <!-- ── HEADER ── -->
        <div class="flex items-start justify-between flex-wrap gap-4 mb-6">
            <div>
                <div class="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-gray-400 mb-1">
                    <span class="inline-block w-2 h-2 rounded-full bg-teal-400 shadow-[0_0_0_3px_rgba(20,184,166,0.2)]"></span>
                    {{ pregnant.kode_kehamilan }}
                </div>
                <h1 class="text-4xl font-light tracking-tight text-gray-800 leading-tight">Detail Kehamilan</h1>
            </div>
            <div class="flex flex-col items-end gap-2">
                <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border" :class="statusPillClass(pregnant.status)"> ✓ {{ pregnant.status }} </span>
                <span class="text-xs text-gray-400">Dibuat {{ formatDateTime(pregnant.created_at) }}</span>
            </div>
        </div>

        <!-- ── STATS ── -->
        <div class="grid grid-cols-3 gap-4 mb-5">
            <div class="bg-white rounded-2xl border border-gray-100 p-5">
                <div class="text-xl font-bold text-gray-800 leading-none mb-1 font-mono tracking-tight">
                    {{ pregnant.breed?.kode_breeding ?? '-' }}
                </div>
                <div class="text-xs font-bold tracking-widest uppercase text-gray-400">Kode Breeding</div>
            </div>
            <div class="bg-white rounded-2xl border border-gray-100 p-5">
                <div class="text-lg font-bold text-gray-800 leading-none mb-1">
                    {{ formatDate(pregnant.check_date) }}
                </div>
                <div class="text-xs font-bold tracking-widest uppercase text-gray-400">Tanggal Periksa</div>
            </div>
            <div class="bg-white rounded-2xl border border-gray-100 p-5">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border" :class="statusPillClass(pregnant.status)">
                    {{ pregnant.status }}
                </span>
                <div class="text-xs font-bold tracking-widest uppercase text-gray-400 mt-2">Status</div>
            </div>
        </div>

        <!-- ── INFO + BREEDING ROW ── -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-5">
            <!-- Detail Kehamilan -->
            <div class="bg-white rounded-2xl border border-gray-100 p-6 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:bg-linear-to-r before:from-teal-400 before:to-teal-600">
                <div class="flex items-center gap-2 text-2xl font-bold uppercase text-black mb-5">
                    <span class="w-7 h-7 rounded-lg bg-teal-50 flex items-center justify-center text-2xl">🤰</span>
                    Informasi Kehamilan
                </div>
                <div class="divide-y divide-gray-50">
                    <div class="flex gap-3 py-2.5 first:pt-0">
                        <span class="text-xs font-medium text-gray-400 w-32 shrink-0 pt-0.5">Kode Kehamilan</span>
                        <span class="text-xs bg-gray-100 px-2 py-0.5 rounded-md font-mono text-gray-600">
                            {{ pregnant.kode_kehamilan }}
                        </span>
                    </div>
                    <div class="flex gap-3 py-2.5">
                        <span class="text-xs font-medium text-gray-400 w-32 shrink-0 pt-0.5">Tanggal Periksa</span>
                        <span class="text-sm text-gray-700">{{ formatDate(pregnant.check_date) }}</span>
                    </div>
                    <div class="flex gap-3 py-2.5">
                        <span class="text-xs font-medium text-gray-400 w-32 shrink-0 pt-0.5">Status</span>
                        <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border" :class="statusPillClass(pregnant.status)">
                            {{ pregnant.status }}
                        </span>
                    </div>
                    <div class="flex gap-3 py-2.5">
                        <span class="text-xs font-medium text-gray-400 w-32 shrink-0 pt-0.5">Catatan</span>
                        <span class="text-sm text-gray-400 italic">{{ pregnant.notes || 'Tidak ada catatan' }}</span>
                    </div>
                    <div class="flex gap-3 py-2.5">
                        <span class="text-xs font-medium text-gray-400 w-32 shrink-0 pt-0.5">Dibuat</span>
                        <span class="text-sm text-gray-600">{{ formatDateTime(pregnant.created_at) }}</span>
                    </div>
                    <div class="flex gap-3 py-2.5 last:pb-0">
                        <span class="text-xs font-medium text-gray-400 w-32 shrink-0 pt-0.5">Diperbarui</span>
                        <span class="text-sm text-gray-600">{{ formatDateTime(pregnant.updated_at) }}</span>
                    </div>
                </div>
            </div>

            <!-- Right Column -->
            <div class="flex flex-col gap-4">
                <!-- Breeding Terkait -->
                <div class="bg-white rounded-2xl border border-gray-100 p-6 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:bg-linear-to-r before:from-violet-400 before:to-indigo-500">
                    <div class="flex items-center gap-2 text-2xl font-bold uppercase text-black mb-4">
                        <span class="w-7 h-7 rounded-lg bg-violet-50 flex items-center justify-center text-2xl">🔗</span>
                        Breeding Terkait
                    </div>
                    <div class="divide-y divide-gray-50">
                        <div class="flex gap-3 py-2.5 first:pt-0">
                            <span class="text-xs font-medium text-gray-400 w-32 shrink-0 pt-0.5">Kode Breeding</span>
                            <span class="text-xs bg-gray-100 px-2 py-0.5 rounded-md font-mono text-gray-600">
                                {{ pregnant.breed?.kode_breeding ?? '-' }}
                            </span>
                        </div>
                        <div class="flex gap-3 py-2.5">
                            <span class="text-xs font-medium text-gray-400 w-32 shrink-0 pt-0.5">Tanggal PKB</span>
                            <span class="text-sm text-gray-700">{{ formatDate(pregnant.breed?.tanggal_pkb) }}</span>
                        </div>
                        <div class="flex gap-3 py-2.5">
                            <span class="text-xs font-medium text-gray-400 w-32 shrink-0 pt-0.5">Status Breeding</span>
                            <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border" :class="statusPillClass(pregnant.breed?.status)">
                                {{ pregnant.breed?.status ?? '-' }}
                            </span>
                        </div>
                        <div class="flex gap-3 py-2.5 last:pb-0">
                            <span class="text-xs font-medium text-gray-400 w-32 shrink-0 pt-0.5">Catatan</span>
                            <span class="text-sm text-gray-400 italic">{{ pregnant.breed?.notes || '-' }}</span>
                        </div>
                    </div>
                </div>

                <!-- Animal Pair -->
                <div class="grid grid-cols-2 gap-4">
                    <!-- Betina -->
                    <div class="bg-white rounded-2xl border border-gray-100 p-5 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:bg-linear-to-r before:from-rose-400 before:to-pink-500">
                        <div class="flex items-center gap-1.5 text-2xl font-bold uppercase text-black mb-3">
                            <span class="w-6 h-6 rounded-md bg-rose-50 flex items-center justify-center text-2xl">♀</span>
                            Betina
                        </div>
                        <div class="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center text-lg mb-2.5">🐄</div>
                        <div class="text-xl font-bold text-gray-800 mb-0.5">
                            {{ pregnant.breed?.female?.kode_product ?? '-' }}
                        </div>
                        <div class="text-xs text-gray-400">ID #{{ pregnant.breed?.female?.id_product ?? '-' }}</div>
                    </div>

                    <!-- Pejantan -->
                    <div class="bg-white rounded-2xl border border-gray-100 p-5 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:bg-linear-to-r before:from-blue-400 before:to-indigo-500">
                        <div class="flex items-center gap-1.5 text-2xl font-bold uppercase text-black mb-3">
                            <span class="w-6 h-6 rounded-md bg-blue-50 flex items-center justify-center text-2xl">♂</span>
                            Pejantan
                        </div>
                        <div class="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-lg mb-2.5">🐂</div>
                        <div class="text-xl font-bold text-gray-800 mb-0.5">
                            {{ pregnant.breed?.male?.kode_product ?? '-' }}
                        </div>
                        <div class="text-xs text-gray-400">ID #{{ pregnant.breed?.male?.id_product ?? '-' }}</div>
                    </div>
                </div>
            </div>
        </div>

        <!-- ── TIMELINE ── -->
        <div class="bg-white rounded-2xl border border-gray-100 p-6 relative overflow-hidden mb-5 before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:bg-linear-to-r before:from-teal-400 before:via-violet-400 before:to-rose-400">
            <div class="flex items-center gap-2 text-2xl font-bold uppercase text-black mb-6">
                <span class="w-7 h-7 rounded-lg bg-teal-50 flex items-center justify-center text-2xl">⏱</span>
                Alur Proses Reproduksi
            </div>

            <div class="flex flex-col">
                <!-- Step 3: Status melahirkan -->
                <div class="flex gap-4">
                    <div class="flex flex-col items-center">
                        <div :class="timelineDotBg('birth')" class="w-9 h-9 rounded-full flex items-center justify-center text-base shrink-0 z-10">🐣</div>
                        <div class="w-px flex-1 bg-gray-100 mt-1.5 min-h-5"></div>
                    </div>
                    <div class="flex-1 pb-5">
                        <div class="text-sm font-medium text-gray-700 mb-0.5">Status: {{ pregnant.status }}</div>
                        <div class="text-xs text-gray-400 mb-2">{{ formatDateTime(pregnant.updated_at) }}</div>
                        <div class="flex items-center flex-wrap gap-2 text-xs text-gray-500 bg-gray-50 rounded-xl px-3 py-2.5 leading-relaxed">
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold border" :class="statusPillClass(pregnant.status)">
                                {{ pregnant.status }}
                            </span>
                            Indukan telah berhasil melalui proses kehamilan
                        </div>
                    </div>
                </div>

                <!-- Step 2: Pemeriksaan -->
                <div class="flex gap-4">
                    <div class="flex flex-col items-center">
                        <div :class="timelineDotBg('check')" class="w-9 h-9 rounded-full flex items-center justify-center text-base shrink-0 z-10">🔬</div>
                        <div class="w-px flex-1 bg-gray-100 mt-1.5 min-h-5"></div>
                    </div>
                    <div class="flex-1 pb-5">
                        <div class="text-sm font-medium text-gray-700 mb-0.5">Pemeriksaan Kehamilan</div>
                        <div class="text-xs text-gray-400 mb-2">{{ formatDate(pregnant.check_date) }}</div>
                        <div class="flex items-center flex-wrap gap-2 text-xs text-gray-500 bg-gray-50 rounded-xl px-3 py-2.5 leading-relaxed">
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold border" :class="statusPillClass(pregnant.status)">
                                {{ pregnant.status }}
                            </span>
                            <span v-if="pregnant.notes">{{ pregnant.notes }}</span>
                            <span v-else class="italic">Tidak ada catatan tambahan</span>
                        </div>
                    </div>
                </div>

                <!-- Step 1: Breeding -->
                <div class="flex gap-4">
                    <div class="flex flex-col items-center">
                        <div :class="timelineDotBg('breed')" class="w-9 h-9 rounded-full flex items-center justify-center text-base shrink-0 z-10">💉</div>
                    </div>
                    <div class="flex-1">
                        <div class="text-sm font-medium text-gray-700 mb-0.5">Breeding (PKB) — {{ pregnant.breed?.kode_breeding ?? '-' }}</div>
                        <div class="text-xs text-gray-400 mb-2">{{ formatDate(pregnant.breed?.tanggal_pkb) }}</div>
                        <div class="flex items-center flex-wrap gap-2 text-xs text-gray-500 bg-gray-50 rounded-xl px-3 py-2.5 leading-relaxed">
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold border" :class="statusPillClass(pregnant.breed?.status)">
                                {{ pregnant.breed?.status ?? '-' }}
                            </span>
                            Indukan
                            <span class="font-semibold text-gray-700">{{ pregnant.breed?.female?.kode_product ?? '-' }}</span>
                            × Pejantan
                            <span class="font-semibold text-gray-700">{{ pregnant.breed?.male?.kode_product ?? '-' }}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- ── INFO ALERT ── -->
        <div class="flex gap-3 bg-blue-50 border border-blue-100 rounded-2xl px-5 py-4">
            <span class="text-base mt-0.5 shrink-0">ℹ️</span>
            <p class="text-xs text-blue-700 leading-relaxed">
                <span class="font-semibold">Kode Kehamilan {{ pregnant.kode_kehamilan }}</span>
                terhubung ke breeding
                <span class="font-semibold">{{ pregnant.breed?.kode_breeding ?? '-' }}</span
                >. Status saat ini <span class="font-semibold">{{ pregnant.status }}</span> — data ini hanya dapat diperbarui melalui menu edit kehamilan.
            </p>
        </div>
    </div>
</template>
