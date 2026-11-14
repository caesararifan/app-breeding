<template>
  <div>
    <div class="flex items-center gap-3 mb-4">
      <Skeleton shape="circle" size="3rem" />
      <Skeleton width="200px" height="1.5rem" />
    </div>

    <div class="rounded-3xl p-6 bg-gray-100">
      <div class="flex gap-4 mb-4">
        <Skeleton width="8rem" height="8rem" class="rounded-2xl" />

        <div class="flex-1 space-y-3">
          <Skeleton width="120px" height="1.2rem" />
          <Skeleton width="60%" height="1.8rem" />

          <div class="flex gap-2">
            <Skeleton width="80px" height="1.2rem" />
            <Skeleton width="80px" height="1.2rem" />
            <Skeleton width="80px" height="1.2rem" />
          </div>
        </div>
      </div>

      <div class="grid grid-cols-3 gap-4">
        <Skeleton height="4rem" />
        <Skeleton height="4rem" />
        <Skeleton height="4rem" />
      </div>
    </div>
  </div>
</template>

<script setup>
import Skeleton from 'primevue/skeleton'
</script>
