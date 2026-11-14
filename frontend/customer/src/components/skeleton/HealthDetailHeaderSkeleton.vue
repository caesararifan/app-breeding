<template>
  <div class="animate-pulse space-y-6">
    <!-- BACK + TITLE -->
    <div class="flex items-center gap-3 mb-4">
      <div class="w-10 h-10 bg-gray-200 rounded-xl"></div>
      <div class="h-6 w-48 bg-gray-200 rounded"></div>
    </div>

    <!-- IMAGE -->
    <div class="w-full h-65 md:h-90 bg-gray-200 rounded-3xl"></div>

    <!-- INFO -->
    <div class="mt-6 text-center space-y-4">
      <div class="h-6 w-40 bg-gray-200 rounded mx-auto"></div>

      <!-- STATS -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
        <div v-for="i in 3" :key="i" class="bg-gray-100 rounded-xl p-4 space-y-2">
          <div class="h-4 w-32 bg-gray-200 rounded"></div>
          <div class="h-6 w-40 bg-gray-300 rounded"></div>
        </div>
      </div>
    </div>
  </div>
</template>
