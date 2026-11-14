<script setup>
import { ref } from 'vue';

import AppMenuItem from './AppMenuItem.vue';

const model = ref([
    {
        label: 'Home',
        items: [{ label: 'Dashboard', icon: 'pi pi-fw pi-home', to: '/' }]
    },
    {
        label: 'Pages',
        icon: 'pi pi-fw pi-briefcase',
        to: '/pages',
        items: [
            {
                label: 'Mitra',
                icon: 'pi pi-fw pi-user',
                to: '/mitra'
            },
            {
                label: 'Products',
                icon: 'pi pi-fw pi-pencil',
                to: '/products'
            },
            {
                label: 'Invest',
                icon: 'pi pi-fw pi-dollar',
                to: '/invest'
            },
            {
                label: 'Transaksi',
                icon: 'pi pi-fw pi-shopping-cart',
                to: '/transaksi'
            },
            {
                label: 'Recording Breeding',
                icon: 'pi pi-list',
                items: [
                    {
                        label: 'Data Perkawinan',
                        icon: 'pi pi-heart',
                        to: '/perkawinan'
                    },
                    {
                        label: 'Data Kehamilan',
                        icon: 'pi pi-heart-fill',
                        to: '/kehamilan'
                    },
                    {
                        label: 'Data Kelahiran',
                        icon: 'pi pi-history',
                        to: '/kelahiran'
                    }
                ]
            },
            {
                label: 'Recording Ternak',
                icon: 'pi pi-folder',
                items: [
                    {
                        label: 'Data Kesehatan Hewan',
                        icon: 'pi pi-heart',
                        to: '/kesehatan'
                    },
                    {
                        label: 'Data Penanganan',
                        icon: 'pi pi-plus',
                        to: '/penanganan'
                    },
                    {
                        label: 'Data Timbangan',
                        icon: 'pi pi-book',
                        to: '/timbangan'
                    }
                ]
            },
            {
                label: 'Data Obat',
                icon: 'pi pi-receipt',
                to: '/obat'
            },
            {
                label: 'Data Kandang',
                icon: 'pi pi-building',
                to: '/kandang'
            },
            {
                label: 'Data Supplier',
                icon: 'pi pi-warehouse',
                to: '/supplier'
            }
        ]
    }
]);
</script>

<template>
    <ul class="layout-menu">
        <template v-for="(item, i) in model" :key="item">
            <app-menu-item v-if="!item.separator" :item="item" :index="i"></app-menu-item>
            <li v-if="item.separator" class="menu-separator"></li>
        </template>
    </ul>
</template>

<style lang="scss" scoped></style>
