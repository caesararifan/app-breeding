<template>
  <div
    class="bg-white rounded-2xl p-5 shadow-lg border border-gray-100 hover:shadow-xl transition-all"
  >
    <div :class="`bg-${color}-50 w-12 h-12 rounded-xl flex items-center justify-center mb-3`">
      <!-- JIKA ICON ADALAH COMPONENT (lucide) -->
      <component v-if="typeof icon !== 'string'" :is="icon" :class="`w-6 h-6 text-${color}-600`" />

      <img v-else :src="icon" class="w-6 h-6 object-contain" alt="icon" />
    </div>

    <p class="text-gray-500 text-sm">{{ label }}</p>
    <p class="text-3xl font-bold text-gray-900">{{ value }}</p>
  </div>
</template>

<script setup>
defineProps({
  icon: {
    type: [Object, String],
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  value: {
    type: [String, Number],
    required: true,
  },
  color: {
    type: String,
    default: 'blue',
  },
})
</script>
