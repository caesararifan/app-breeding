<template>
  <div class="bg-white rounded-2xl p-6 shadow border">
    <div class="flex items-center gap-3 mb-4">
      <Skeleton shape="circle" size="3rem" />
      <Skeleton width="220px" height="1.5rem" />
    </div>

    <div class="grid grid-cols-2 gap-4 mb-6">
      <Skeleton height="4rem" />
      <Skeleton height="4rem" />
      <Skeleton height="4rem" class="col-span-2" />
    </div>

    <div class="space-y-3">
      <Skeleton height="2.5rem" />
      <Skeleton height="2.5rem" />
    </div>
  </div>
</template>

<script setup>
import Skeleton from 'primevue/skeleton'
</script>
