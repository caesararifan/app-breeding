<script setup>
import { ref } from 'vue';

const props = defineProps({
    items: {
        type: Array,
        default: () => []
    }
});

const menuItems = ref([
    { label: 'Add New', icon: 'pi pi-fw pi-plus' },
    { label: 'Remove', icon: 'pi pi-fw pi-trash' }
]);

const colors = [
    { bg: 'bg-orange-500', text: 'text-orange-500' },
    { bg: 'bg-cyan-500', text: 'text-cyan-500' },
    { bg: 'bg-pink-500', text: 'text-pink-500' },
    { bg: 'bg-green-500', text: 'text-green-500' },
    { bg: 'bg-purple-500', text: 'text-purple-500' },
    { bg: 'bg-teal-500', text: 'text-teal-500' }
];
</script>

<template>
    <div class="card">
        <div class="flex justify-between items-center mb-6">
            <div class="font-semibold text-xl">Best Selling Products</div>
            <div>
                <Button icon="pi pi-ellipsis-v" class="p-button-text p-button-plain p-button-rounded" @click="$refs.menu.toggle($event)" />
                <Menu ref="menu" popup :model="menuItems" class="min-w-40!" />
            </div>
        </div>

        <ul class="list-none p-0 m-0">
            <li v-for="(item, index) in props.items" :key="item.type_product" class="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div>
                    <span class="text-surface-900 dark:text-surface-0 font-medium mr-2 mb-1 md:mb-0">
                        {{ item.type_product }}
                    </span>
                    <div class="mt-1 text-muted-color">Total transaksi: {{ item.total_transaksi }}</div>
                </div>

                <div class="mt-2 md:mt-0 ml-0 md:ml-20 flex items-center">
                    <div class="bg-surface-300 dark:bg-surface-500 rounded-border overflow-hidden w-40 lg:w-24" style="height: 8px">
                        <div :class="`${colors[index % colors.length].bg} h-full`" :style="{ width: item.percentage + '%' }"></div>
                    </div>

                    <span :class="`${colors[index % colors.length].text} ml-4 font-medium`"> %{{ item.percentage }} </span>
                </div>
            </li>
        </ul>
    </div>
</template>
