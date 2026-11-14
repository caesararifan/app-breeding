<script setup>
const props = defineProps({
    items: {
        type: Array,
        default: () => []
    }
});

const formatCurrency = (value) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR'
    }).format(value);
};
</script>

<template>
    <div class="card">
        <div class="font-semibold text-xl mb-4">Recent Sales</div>
        <DataTable :value="items" :rows="5" :paginator="true" responsiveLayout="scroll">
            <Column field="kode_product" header="Kode Product" :sortable="true" style="width: 35%"></Column>
            <Column field="type_product" header=" Type Product" :sortable="true" style="width: 35%"></Column>
            <Column field="jumlah_investasi" header="Jumlah Inves" :sortable="true" style="width: 35%">
                <template #body="slotProps">
                    {{ formatCurrency(slotProps.data.jumlah_investasi) }}
                </template>
            </Column>
        </DataTable>
    </div>
</template>
