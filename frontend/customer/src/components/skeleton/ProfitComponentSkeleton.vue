<template>
  <div class="bg-white rounded-2xl p-6 shadow border">
    <div class="flex items-center gap-3 mb-4">
      <Skeleton shape="circle" size="3rem" />
      <Skeleton width="180px" height="1.5rem" />
    </div>

    <Skeleton height="3rem" class="mb-4" />

    <div class="grid grid-cols-2 gap-4">
      <Skeleton height="3rem" />
      <Skeleton height="3rem" />
      <Skeleton height="3rem" class="col-span-2" />
    </div>
  </div>
</template>

<script setup>
import Skeleton from 'primevue/skeleton'
</script>
