<script setup>
import { useBirthStorage } from '@/service/stores/birthStorage';
import ProgressSpinner from 'primevue/progressspinner';
import { useToast } from 'primevue/usetoast';
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const toast = useToast();
const birthStore = useBirthStorage();

const birth = ref(null);

// ── Carousel state per goat (keyed by id_product) ──
const carouselIndex = ref({});
let autoTimers = {};

const getDetail = async () => {
    try {
        const kode = route.params.kode_kelahiran;
        const res = await birthStore.getBirthbyId(kode);
        birth.value = res.data.data;

        // init carousel index untuk setiap goat
        birth.value?.goats?.forEach((g) => {
            carouselIndex.value[g.id_product] = 0;
        });

        // start auto-slide setelah data siap
        birth.value?.goats?.forEach((g) => startAuto(g));
    } catch {
        toast.add({ severity: 'error', summary: 'Error', detail: 'Gagal memuat data kelahiran', life: 3000 });
    }
};

const photos = (goat) => [goat.photo1, goat.photo2, goat.photo3].filter(Boolean);

const moveCarousel = (goat, dir) => {
    const len = photos(goat).length;
    if (len <= 1) return;
    carouselIndex.value[goat.id_product] = (carouselIndex.value[goat.id_product] + dir + len) % len;
    resetAuto(goat);
};

const goToSlide = (goat, idx) => {
    carouselIndex.value[goat.id_product] = idx;
    resetAuto(goat);
};

const startAuto = (goat) => {
    const len = photos(goat).length;
    if (len <= 1) return;
    autoTimers[goat.id_product] = setInterval(() => moveCarousel(goat, 1), 3000);
};

const resetAuto = (goat) => {
    clearInterval(autoTimers[goat.id_product]);
    startAuto(goat);
};

onBeforeUnmount(() => {
    Object.values(autoTimers).forEach(clearInterval);
});

// ── Helpers ──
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

const formatCurrency = (val) => {
    const num = parseFloat(val);
    if (!num) return null;
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num);
};

const genderLabel = (g) => {
    if (!g) return '-';
    return g.toLowerCase() === 'male' ? '♂ Jantan' : '♀ Betina';
};

const genderPillClass = (g) => {
    if (!g) return 'bg-gray-100 text-gray-600 border-gray-200';
    return g.toLowerCase() === 'male' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-rose-50 text-rose-700 border-rose-200';
};

const statusPillClass = (status) => {
    if (!status) return 'bg-gray-100 text-gray-600 border-gray-200';
    const s = status.toLowerCase();
    if (s === 'hidup' || s === 'berhasil') return 'bg-green-50 text-green-700 border-green-200';
    if (s === 'mati' || s === 'gagal') return 'bg-red-50 text-red-700 border-red-200';
    return 'bg-yellow-50 text-yellow-700 border-yellow-200';
};

const allAlive = computed(() => birth.value?.goats?.every((g) => g.status?.toLowerCase() === 'hidup') ?? false);

onMounted(getDetail);
</script>

<template>
    <!-- LOADING -->
    <div v-if="!birth" class="flex items-center justify-center h-screen">
        <ProgressSpinner />
    </div>

    <!-- PAGE -->
    <div v-else class="min-h-screen bg-gray-50 p-6 font-sans">
        <!-- ── HEADER ── -->
        <div class="flex items-start justify-between flex-wrap gap-4 mb-6">
            <div>
                <div class="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-gray-400 mb-1.5">
                    <span class="inline-block w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_0_3px_rgba(16,185,129,0.2)]"></span>
                    {{ birth.kode_kelahiran }}
                </div>
                <h1 class="text-2xl font-bold text-gray-800 leading-snug tracking-tight">Detail Kelahiran</h1>
            </div>
            <div class="flex flex-col items-end gap-2">
                <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border bg-green-50 text-green-700 border-green-200"> 🐣 {{ birth.offspring_count }} Anakan Lahir </span>
                <span class="text-sm font-medium text-gray-400">{{ formatDate(birth.birth_date) }}</span>
            </div>
        </div>

        <!-- ── STATS ── -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
            <div class="bg-white rounded-2xl border border-gray-200 p-4">
                <div class="text-base font-bold text-gray-800 font-mono mb-1.5">
                    {{ birth.breed?.kode_breeding ?? '-' }}
                </div>
                <div class="text-xs font-bold tracking-widest uppercase text-gray-400">Kode Breeding</div>
            </div>
            <div class="bg-white rounded-2xl border border-gray-200 p-4">
                <div class="text-base font-bold text-gray-800 mb-1.5">
                    {{ formatDate(birth.birth_date) }}
                </div>
                <div class="text-xs font-bold tracking-widest uppercase text-gray-400">Tanggal Lahir</div>
            </div>
            <div class="bg-white rounded-2xl border border-gray-200 p-4">
                <div class="text-2xl font-bold text-emerald-500 leading-none mb-1.5">{{ birth.offspring_count }} Ekor</div>
                <div class="text-xs font-bold tracking-widest uppercase text-gray-400">Jumlah Anakan</div>
            </div>
            <div class="bg-white rounded-2xl border border-gray-200 p-4">
                <div class="mb-1.5">
                    <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border" :class="statusPillClass(birth.breed?.status)">
                        {{ birth.breed?.status ?? '-' }}
                    </span>
                </div>
                <div class="text-xs font-bold tracking-widest uppercase text-gray-400">Status Breeding</div>
            </div>
        </div>

        <!-- ── INFO + BREEDING ── -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-5">
            <!-- Informasi Kelahiran -->
            <div class="bg-white rounded-2xl border border-gray-200 p-6 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:bg-linear-to-r before:from-emerald-400 before:to-green-600">
                <div class="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-gray-500 mb-5">
                    <span class="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center text-sm">🐣</span>
                    Informasi Kelahiran
                </div>
                <div class="divide-y divide-gray-100">
                    <div class="flex gap-3 py-2.5 first:pt-0">
                        <span class="text-xs font-semibold text-gray-500 w-32 shrink-0 pt-0.5">Kode Kelahiran</span>
                        <span class="text-xs bg-gray-100 px-2 py-0.5 rounded-md font-mono font-bold text-gray-700">{{ birth.kode_kelahiran }}</span>
                    </div>
                    <div class="flex gap-3 py-2.5">
                        <span class="text-xs font-semibold text-gray-500 w-32 shrink-0 pt-0.5">Tanggal Lahir</span>
                        <span class="text-sm font-semibold text-gray-800">{{ formatDate(birth.birth_date) }}</span>
                    </div>
                    <div class="flex gap-3 py-2.5">
                        <span class="text-xs font-semibold text-gray-500 w-32 shrink-0 pt-0.5">Jumlah Anakan</span>
                        <span class="text-lg font-bold text-emerald-500 leading-none">{{ birth.offspring_count }} ekor</span>
                    </div>
                    <div class="flex gap-3 py-2.5">
                        <span class="text-xs font-semibold text-gray-500 w-32 shrink-0 pt-0.5">Catatan</span>
                        <span class="text-sm text-gray-400 italic font-medium">{{ birth.notes || 'Tidak ada catatan' }}</span>
                    </div>
                    <div class="flex gap-3 py-2.5">
                        <span class="text-xs font-semibold text-gray-500 w-32 shrink-0 pt-0.5">Dibuat</span>
                        <span class="text-sm font-semibold text-gray-700">{{ formatDateTime(birth.created_at) }}</span>
                    </div>
                    <div class="flex gap-3 py-2.5 last:pb-0">
                        <span class="text-xs font-semibold text-gray-500 w-32 shrink-0 pt-0.5">Diperbarui</span>
                        <span class="text-sm font-semibold text-gray-700">{{ formatDateTime(birth.updated_at) }}</span>
                    </div>
                </div>
            </div>

            <!-- Breeding Terkait -->
            <div class="bg-white rounded-2xl border border-gray-200 p-6 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:bg-linear-to-r before:from-violet-400 before:to-indigo-500">
                <div class="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-gray-500 mb-5">
                    <span class="w-7 h-7 rounded-lg bg-violet-50 flex items-center justify-center text-sm">🔗</span>
                    Breeding Terkait
                </div>
                <div class="divide-y divide-gray-100">
                    <div class="flex gap-3 py-2.5 first:pt-0">
                        <span class="text-xs font-semibold text-gray-500 w-32 shrink-0 pt-0.5">Kode Breeding</span>
                        <span class="text-xs bg-gray-100 px-2 py-0.5 rounded-md font-mono font-bold text-gray-700">{{ birth.breed?.kode_breeding ?? '-' }}</span>
                    </div>
                    <div class="flex gap-3 py-2.5">
                        <span class="text-xs font-semibold text-gray-500 w-32 shrink-0 pt-0.5">Tanggal PKB</span>
                        <span class="text-sm font-semibold text-gray-800">{{ formatDate(birth.breed?.tanggal_pkb) }}</span>
                    </div>
                    <div class="flex gap-3 py-2.5">
                        <span class="text-xs font-semibold text-gray-500 w-32 shrink-0 pt-0.5">Status</span>
                        <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold border" :class="statusPillClass(birth.breed?.status)">
                            {{ birth.breed?.status ?? '-' }}
                        </span>
                    </div>
                    <div class="flex gap-3 py-2.5">
                        <span class="text-xs font-semibold text-gray-500 w-32 shrink-0 pt-0.5">Indukan (♀)</span>
                        <span class="text-xs bg-gray-100 px-2 py-0.5 rounded-md font-mono font-bold text-gray-700">{{ birth.breed?.female?.kode_product ?? '-' }}</span>
                    </div>
                    <div class="flex gap-3 py-2.5">
                        <span class="text-xs font-semibold text-gray-500 w-32 shrink-0 pt-0.5">Pejantan (♂)</span>
                        <span class="text-xs bg-gray-100 px-2 py-0.5 rounded-md font-mono font-bold text-gray-700">{{ birth.breed?.male?.kode_product ?? '-' }}</span>
                    </div>
                    <div class="flex gap-3 py-2.5 last:pb-0">
                        <span class="text-xs font-semibold text-gray-500 w-32 shrink-0 pt-0.5">Catatan</span>
                        <span class="text-sm text-gray-400 italic font-medium">{{ birth.breed?.notes || 'Tidak ada catatan' }}</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- ── DATA ANAKAN HEADER ── -->
        <div class="flex items-center justify-between mb-4">
            <div class="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-gray-500">
                <span class="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center text-sm">🐑</span>
                Data Anakan ({{ birth.goats?.length ?? 0 }} ekor)
            </div>
            <span v-if="allAlive" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border bg-green-50 text-green-700 border-green-200"> ● Semua Hidup </span>
        </div>

        <!-- ── GOAT CARDS ── -->
        <div class="flex flex-col gap-4 mb-5">
            <div v-for="goat in birth.goats" :key="goat.id_product" class="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                <!-- ── CAROUSEL ── -->
                <div class="relative overflow-hidden bg-gray-100" style="height: 220px">
                    <!-- Track -->
                    <div class="flex h-full transition-transform duration-500 ease-in-out" :style="{ transform: `translateX(-${(carouselIndex[goat.id_product] ?? 0) * 100}%)` }">
                        <div v-for="(photo, pi) in photos(goat)" :key="pi" class="min-w-full h-full shrink-0">
                            <img :src="photo" :alt="`Foto ${pi + 1}`" class="w-full h-full object-cover" />
                        </div>
                    </div>

                    <!-- Fallback kalau tidak ada foto -->
                    <div v-if="photos(goat).length === 0" class="absolute inset-0 flex items-center justify-center text-6xl text-gray-300 bg-gray-50">🐑</div>

                    <!-- Prev / Next — hanya tampil kalau foto > 1 -->
                    <template v-if="photos(goat).length > 1">
                        <button
                            class="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 backdrop-blur-sm border border-gray-200 flex items-center justify-center text-gray-700 text-sm font-bold z-10 hover:bg-white transition-colors"
                            @click="moveCarousel(goat, -1)"
                        >
                            ‹
                        </button>
                        <button
                            class="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 backdrop-blur-sm border border-gray-200 flex items-center justify-center text-gray-700 text-sm font-bold z-10 hover:bg-white transition-colors"
                            @click="moveCarousel(goat, 1)"
                        >
                            ›
                        </button>

                        <!-- Dots -->
                        <div class="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex gap-1.5">
                            <button
                                v-for="(_, di) in photos(goat)"
                                :key="di"
                                class="h-1.5 rounded-full transition-all duration-300"
                                :class="(carouselIndex[goat.id_product] ?? 0) === di ? 'bg-white w-5' : 'bg-white/50 w-1.5'"
                                @click="goToSlide(goat, di)"
                            ></button>
                        </div>
                    </template>
                </div>

                <!-- ── GOAT INFO ── -->
                <div class="p-5">
                    <!-- Name + Status -->
                    <div class="flex items-start justify-between flex-wrap gap-3 mb-1">
                        <div>
                            <div class="text-2xl font-bold text-gray-800 leading-tight mb-0.5">{{ goat.kode_product }}</div>
                            <div class="text-sm font-semibold text-gray-500">{{ goat.type_product }} · {{ goat.jenis_product }}</div>
                        </div>
                        <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border" :class="statusPillClass(goat.status)"> ● {{ goat.status }} </span>
                    </div>

                    <!-- Tags -->
                    <div class="flex flex-wrap gap-2 my-3">
                        <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border" :class="genderPillClass(goat.gender)">
                            {{ genderLabel(goat.gender) }}
                        </span>
                        <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border bg-gray-50 text-gray-600 border-gray-200"> 🎂 {{ formatDate(goat.birth_date) }} </span>
                        <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border bg-gray-50 text-gray-600 border-gray-200"> ⚖️ {{ goat.bobot }} kg </span>
                    </div>

                    <!-- Detail rows -->
                    <div class="border-t border-gray-100 pt-3 divide-y divide-gray-50">
                        <div class="flex justify-between items-center py-2">
                            <span class="text-xs font-semibold text-gray-500">ID Produk</span>
                            <span class="text-xs font-bold font-mono bg-gray-100 px-2 py-0.5 rounded-md text-gray-700">#{{ goat.id_product }}</span>
                        </div>
                        <div class="flex justify-between items-center py-2">
                            <span class="text-xs font-semibold text-gray-500">Induk Betina</span>
                            <span class="text-xs font-bold font-mono bg-gray-100 px-2 py-0.5 rounded-md text-gray-700">ID #{{ goat.mother_id ?? '-' }}</span>
                        </div>
                        <div class="flex justify-between items-center py-2">
                            <span class="text-xs font-semibold text-gray-500">Induk Jantan</span>
                            <span class="text-xs font-bold font-mono bg-gray-100 px-2 py-0.5 rounded-md text-gray-700">ID #{{ goat.father_id ?? '-' }}</span>
                        </div>
                        <div class="flex justify-between items-center py-2">
                            <span class="text-xs font-semibold text-gray-500">Kandang</span>
                            <span v-if="goat.kandang_id" class="text-xs font-bold font-mono bg-gray-100 px-2 py-0.5 rounded-md text-gray-700">#{{ goat.kandang_id }}</span>
                            <span v-else class="text-xs text-gray-400 italic font-medium">Belum ditetapkan</span>
                        </div>
                        <div class="flex justify-between items-center py-2">
                            <span class="text-xs font-semibold text-gray-500">Harga Jual</span>
                            <span v-if="formatCurrency(goat.harga_jual)" class="text-xs font-bold text-gray-700">{{ formatCurrency(goat.harga_jual) }}</span>
                            <span v-else class="text-xs text-gray-400 italic font-medium">Belum ditetapkan</span>
                        </div>
                        <div class="flex justify-between items-center py-2 last:pb-0">
                            <span class="text-xs font-semibold text-gray-500">Terdaftar</span>
                            <span class="text-xs font-semibold text-gray-700">{{ formatDateTime(goat.created_at) }}</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Empty state -->
            <div v-if="!birth.goats || birth.goats.length === 0" class="bg-white rounded-2xl border border-gray-200 p-12 text-center">
                <div class="text-5xl mb-3">🐑</div>
                <div class="text-base font-bold text-gray-500">Belum ada data anakan terdaftar</div>
                <div class="text-sm font-medium text-gray-400 mt-1">Data anakan akan muncul setelah didaftarkan</div>
            </div>
        </div>

        <!-- ── TIMELINE ── -->
        <div class="bg-white rounded-2xl border border-gray-200 p-6 relative overflow-hidden mb-5 before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:bg-linear-to-r before:from-sky-400 before:to-blue-500">
            <div class="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-gray-500 mb-6">
                <span class="w-7 h-7 rounded-lg bg-sky-50 flex items-center justify-center text-sm">⏱</span>
                Alur Proses Reproduksi
            </div>

            <div class="flex flex-col">
                <!-- Kelahiran -->
                <div class="flex gap-4">
                    <div class="flex flex-col items-center">
                        <div class="w-9 h-9 rounded-full bg-emerald-50 flex items-center justify-center text-base shrink-0">🐣</div>
                        <div class="w-px flex-1 bg-gray-200 mt-1.5 min-h-5"></div>
                    </div>
                    <div class="flex-1 pb-5">
                        <div class="text-sm font-bold text-gray-800 mb-0.5">Kelahiran Anakan</div>
                        <div class="text-xs font-semibold text-gray-400 mb-2">{{ formatDate(birth.birth_date) }}</div>
                        <div class="flex items-center flex-wrap gap-2 text-xs font-semibold text-gray-600 bg-gray-50 rounded-xl px-3 py-2.5 leading-relaxed">
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border bg-green-50 text-green-700 border-green-200"> {{ birth.offspring_count }} ekor lahir </span>
                            <span v-for="goat in birth.goats" :key="goat.id_product"> {{ goat.kode_product }} · {{ goat.type_product }} · {{ genderLabel(goat.gender) }} · {{ goat.bobot }} kg </span>
                        </div>
                    </div>
                </div>

                <!-- Pemeriksaan -->
                <div class="flex gap-4">
                    <div class="flex flex-col items-center">
                        <div class="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center text-base shrink-0">🔬</div>
                        <div class="w-px flex-1 bg-gray-200 mt-1.5 min-h-5"></div>
                    </div>
                    <div class="flex-1 pb-5">
                        <div class="text-sm font-bold text-gray-800 mb-0.5">Pemeriksaan Kehamilan</div>
                        <div class="text-xs font-semibold text-gray-400 mb-2">Sebelum kelahiran</div>
                        <div class="flex items-center flex-wrap gap-2 text-xs font-semibold text-gray-600 bg-gray-50 rounded-xl px-3 py-2.5 leading-relaxed">
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border bg-green-50 text-green-700 border-green-200">Positif</span>
                            Indukan terkonfirmasi bunting dari breeding {{ birth.breed?.kode_breeding ?? '-' }}
                        </div>
                    </div>
                </div>

                <!-- Breeding -->
                <div class="flex gap-4">
                    <div class="flex flex-col items-center">
                        <div class="w-9 h-9 rounded-full bg-violet-50 flex items-center justify-center text-base shrink-0">💉</div>
                    </div>
                    <div class="flex-1">
                        <div class="text-sm font-bold text-gray-800 mb-0.5">Breeding (PKB) — {{ birth.breed?.kode_breeding ?? '-' }}</div>
                        <div class="text-xs font-semibold text-gray-400 mb-2">{{ formatDate(birth.breed?.tanggal_pkb) }}</div>
                        <div class="flex items-center flex-wrap gap-2 text-xs font-semibold text-gray-600 bg-gray-50 rounded-xl px-3 py-2.5 leading-relaxed">
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border" :class="statusPillClass(birth.breed?.status)">
                                {{ birth.breed?.status ?? '-' }}
                            </span>
                            Indukan <span class="font-bold text-gray-800">ID #{{ birth.breed?.female_id }}</span> × Pejantan <span class="font-bold text-gray-800">ID #{{ birth.breed?.male_id }}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- ── INFO ALERT ── -->
        <div class="flex gap-3 bg-emerald-50 border border-emerald-200 rounded-2xl px-5 py-4">
            <span class="text-base mt-0.5 shrink-0">🐑</span>
            <p class="text-sm font-semibold text-emerald-700 leading-relaxed">
                <span class="font-bold">{{ birth.kode_kelahiran }}</span> mencatat <span class="font-bold">{{ birth.offspring_count }} anakan</span> dari breeding <span class="font-bold">{{ birth.breed?.kode_breeding ?? '-' }}</span
                >. Data anakan sudah terdaftar sebagai produk aktif dan dapat dikelola di menu <span class="font-bold">Manajemen Ternak</span>.
            </p>
        </div>
    </div>
</template>
