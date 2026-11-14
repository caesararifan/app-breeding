<template>
  <div>
    <!-- Title Skeleton -->
    <div class="flex items-center gap-2 mb-4">
      <Skeleton shape="circle" size="1.25rem" />
      <Skeleton width="200px" height="1rem" />
    </div>

    <!-- List Skeleton -->
    <div class="grid gap-4">
      <div
        v-for="i in 3"
        :key="i"
        class="bg-linear-to-r from-pink-50 to-purple-50 rounded-2xl p-4 border border-pink-100"
      >
        <div class="flex gap-4">
          <!-- Image -->
          <Skeleton width="80px" height="80px" borderRadius="12px" />

          <div class="flex-1 space-y-3">
            <!-- Name -->
            <Skeleton width="60%" height="1rem" />

            <!-- Badges -->
            <div class="flex gap-2">
              <Skeleton width="60px" height="0.75rem" borderRadius="999px" />
              <Skeleton width="80px" height="0.75rem" borderRadius="999px" />
            </div>

            <!-- Meta -->
            <div class="grid grid-cols-3 gap-2">
              <div>
                <Skeleton width="50px" height="0.6rem" />
                <Skeleton width="70px" height="0.8rem" />
              </div>
              <div>
                <Skeleton width="50px" height="0.6rem" />
                <Skeleton width="50px" height="0.8rem" />
              </div>
              <div>
                <Skeleton width="50px" height="0.6rem" />
                <Skeleton width="60px" height="0.8rem" />
              </div>
            </div>
          </div>

          <!-- Chevron -->
          <Skeleton shape="circle" size="1.25rem" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import Skeleton from 'primevue/skeleton'
</script>
