<template>
  <div class="bg-white rounded-2xl p-6 shadow animate-pulse">
    <div class="h-6 w-48 bg-gray-200 rounded mb-6"></div>

    <div class="space-y-4">
      <div v-for="i in 3" :key="i" class="border rounded-xl p-4 space-y-2">
        <div class="h-4 w-32 bg-gray-200 rounded"></div>
        <div class="h-5 w-48 bg-gray-300 rounded"></div>
        <div class="h-4 w-full bg-gray-200 rounded"></div>
      </div>
    </div>
  </div>
</template>
