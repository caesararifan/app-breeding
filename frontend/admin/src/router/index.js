import AppLayout from '@/layout/AppLayout.vue';
import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/auth/login',
            name: 'login',
            component: () => import('@/views/pages/auth/Login.vue')
        },
        {
            path: '/',
            component: AppLayout,
            children: [
                {
                    path: '/',
                    name: 'dashboard',
                    meta: { requiresAuth: true },
                    component: () => import('@/views/Dashboard.vue')
                },
                {
                    path: '/mitra',
                    name: 'mitra',
                    component: () => import('@/views/pages/MitraPage.vue')
                },
                {
                    path: '/mitra/add',
                    name: 'addMitra',
                    component: () => import('@/views/layout/Mitra/AddMitraLayout.vue')
                },
                {
                    path: '/mitra/edit/:kode_unik',
                    name: 'editMitra',
                    component: () => import('@/views/layout/Mitra/EditMitraLayout.vue')
                },
                {
                    path: '/mitra/detail/:kode_unik',
                    name: 'detailMitra',
                    component: () => import('@/views/layout/Mitra/DetailMitraLayout.vue')
                },
                {
                    path: '/products',
                    name: 'products',
                    component: () => import('@/views/pages/ProductPage.vue')
                },
                {
                    path: '/products/add',
                    name: 'addProduct',
                    component: () => import('@/views/layout/Product/AddProductLayout.vue')
                },
                {
                    path: '/products/detail/:kode_product',
                    name: 'detailProduct',
                    component: () => import('@/views/layout/Product/DetailProductLayout.vue')
                },
                {
                    path: '/products/add/child',
                    name: 'addProductChild',
                    component: () => import('@/views/layout/Product/AddChildProductLayout.vue')
                },
                {
                    path: '/products/edit/:id',
                    name: 'editProduct',
                    component: () => import('@/views/layout/Product/EditProductLayout.vue')
                },
                {
                    path: '/invest',
                    name: 'investment',
                    component: () => import('@/views/pages/InvestPage.vue')
                },
                {
                    path: '/invest/add',
                    name: 'addInvestment',
                    component: () => import('@/views/layout/Invest/AddInvestLayout.vue')
                },
                {
                    path: '/invest/add/product',
                    name: 'addInvestmentProduct',
                    component: () => import('@/views/layout/Invest/AddInvestProductLayout.vue')
                },
                {
                    path: '/invest/edit/:id',
                    name: 'editInvestment',
                    component: () => import('@/views/layout/Invest/EditInvestLayout.vue')
                },
                {
                    path: 'invest/detail/:kode_investasi',
                    name: 'detailInvestment',
                    component: () => import('@/views/layout/Invest/DetailInvestLayout.vue')
                },
                {
                    path: '/transaksi',
                    name: 'transaksi',
                    component: () => import('@/views/pages/TransaksiPage.vue')
                },
                {
                    path: '/transaksi/add',
                    name: 'addTransaksi',
                    component: () => import('@/views/layout/Transaksi/AddTransaksiLayout.vue')
                },
                {
                    path: '/transaksi/edit/:kode_transaksi',
                    name: 'editTransaksi',
                    component: () => import('@/views/layout/Transaksi/EditTransaksiLayout.vue')
                },
                {
                    path: '/transaksi/detail/:kode_transaksi',
                    name: 'detailTransaksi',
                    component: () => import('@/views/layout/Transaksi/DetailTransaksiLayout.vue')
                },
                {
                    path: '/obat',
                    name: 'obat',
                    component: () => import('@/views/pages/ObatPage.vue')
                },
                {
                    path: '/obat/add',
                    name: 'addObat',
                    component: () => import('@/views/layout/Obat/AddLayoutObat.vue')
                },
                {
                    path: '/obat/edit/:id',
                    name: 'editObat',
                    component: () => import('@/views/layout/Obat/EditLayoutObat.vue')
                },
                {
                    path: '/perkawinan',
                    name: 'perkawinan',
                    component: () => import('@/views/pages/RecordingBreeding/PerkawinanPage.vue')
                },
                {
                    path: '/perkawinan/add',
                    name: 'addPerkawinan',
                    component: () => import('@/views/layout/Breeding/AddPerkawinanLayout.vue')
                },
                {
                    path: '/perkawinan/edit/:id',
                    name: 'editPerkawinan',
                    component: () => import('@/views/layout/Breeding/EditPerkawinanLayout.vue')
                },
                {
                    path: '/perkawinan/detail/:kode_breeding',
                    name: 'detailPerkawinan',
                    component: () => import('@/views/layout/Breeding/DetailPerkawinanLayout.vue')
                },
                {
                    path: '/kehamilan',
                    name: 'kehamilan',
                    component: () => import('@/views/pages/RecordingBreeding/KehamilanPage.vue')
                },
                {
                    path: '/kehamilan/add',
                    name: 'addKehamilan',
                    component: () => import('@/views/layout/Pregnant/AddKehamilanLayout.vue')
                },
                {
                    path: 'kehamilan/detail/:kode_kehamilan',
                    name: 'detailKehamilan',
                    component: () => import('@/views/layout/Pregnant/DetailKehamilanLayout.vue')
                },
                {
                    path: 'kehamilan/edit/:id',
                    name: 'editKehamilan',
                    component: () => import('@/views/layout/Pregnant/EditKehamilanLayout.vue')
                },
                {
                    path: '/kelahiran',
                    name: 'kelahiran',
                    component: () => import('@/views/pages/RecordingBreeding/KelahiranPage.vue')
                },
                {
                    path: '/kelahiran/add',
                    name: 'addKelahiran',
                    component: () => import('@/views/layout/Birth/AddLayoutBirth.vue')
                },
                {
                    path: '/kelahiran/detail/:kode_kelahiran',
                    name: 'detailKelahiran',
                    component: () => import('@/views/layout/Birth/DetailBirthLayout.vue')
                },
                {
                    path: '/kelahiran/edit/:id',
                    name: 'editKelahiran',
                    component: () => import('@/views/layout/Birth/EditBirthLayout.vue')
                },
                {
                    path: '/kesehatan',
                    name: 'kesehatan',
                    component: () => import('@/views/pages/RecordingTernak/KesehatanPage.vue')
                },
                {
                    path: '/kesehatan/add',
                    name: 'addKesehatan',
                    component: () => import('@/views/layout/Kesehatan/AddKesehatanLayout.vue')
                },
                {
                    path: '/kesehatan/detail/:kode_kesehatan',
                    name: 'detailPenanganan',
                    component: () => import('@/views/layout/Kesehatan/DetailKesehatanLayout.vue')
                },
                {
                    path: '/kesehatan/edit/:id',
                    name: 'editKesehatan',
                    component: () => import('@/views/layout/Kesehatan/EditKesehatanLayout.vue')
                },
                {
                    path: '/penanganan',
                    name: 'penanganan',
                    component: () => import('@/views/pages/RecordingTernak/PenangananPage.vue')
                },
                {
                    path: '/penanganan/add',
                    name: 'addPenanganan',
                    component: () => import('@/views/layout/Penanganan/AddPenangananLayout.vue')
                },
                {
                    path: '/penanganan/edit/:id',
                    name: 'editPenaganan',
                    component: () => import('@/views/layout/Penanganan/EditPenangananLayout.vue')
                },
                {
                    path: '/timbangan',
                    name: 'timbangan',
                    component: () => import('@/views/pages/RecordingTernak/TimbanganPage.vue')
                },
                {
                    path: '/timbangan/add',
                    name: 'addTimbangan',
                    component: () => import('@/views/layout/Timbangan/AddTimbanganLayout.vue')
                },
                {
                    path: '/timbangan/edit/:id',
                    name: 'editTimbangan',
                    component: () => import('@/views/layout/Timbangan/EditTimbanganLayout.vue')
                },
                {
                    path: '/kandang',
                    name: 'kandang',
                    component: () => import('@/views/pages/KandangPage.vue')
                },
                {
                    path: '/kandang',
                    name: 'addKandang',
                    component: () => import('@/views/layout/Kandang/AddKandangLayout.vue')
                },
                {
                    path: '/kandang/edit/:id',
                    name: 'editKandang',
                    component: () => import('@/views/layout/Kandang/EditKandangLayout.vue')
                },
                {
                    path: '/supplier',
                    name: 'supplier',
                    component: () => import('@/views/pages/SupplierPage.vue')
                },
                {
                    path: '/supplier/add',
                    name: 'addSupplier',
                    component: () => import('@/views/layout/Supplier/AddSupplierLayout.vue')
                },
                {
                    path: '/supplier/edit/:id',
                    name: 'editSupplier',
                    component: () => import('@/views/layout/Supplier/EditSupplierLayout.vue')
                }
            ]
        }
    ]
});

router.beforeEach((to, _from, next) => {
    const token = localStorage.getItem('token');

    if (to.meta.requiresAuth && !token) {
        next({ name: 'login' });
    } else if (to.name === 'login' && token) {
        next({ name: 'dashboard' });
    } else {
        next();
    }
});

export default router;
