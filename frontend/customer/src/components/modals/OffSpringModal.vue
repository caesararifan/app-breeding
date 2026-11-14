<!-- src/components/modals/OffspringModal.vue -->
<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="selectedOffspring"
        @click.self="closeModal"
        class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      >
        <div class="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl">
          <div class="flex justify-between items-start mb-4">
            <h4 class="text-xl font-bold text-gray-900">Detail Anakan</h4>
            <button
              @click="closeModal"
              class="bg-gray-100 p-2 rounded-xl hover:bg-gray-200 transition-colors"
            >
              <X class="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <img
            :src="selectedOffspring.image"
            :alt="selectedOffspring.name"
            class="w-full h-64 object-cover rounded-2xl mb-4"
          />

          <h5 class="text-2xl font-bold text-gray-900 mb-4">
            {{ selectedOffspring.name }}
          </h5>

          <div class="space-y-3">
            <div class="bg-gray-50 rounded-xl p-4">
              <p class="text-gray-500 text-sm mb-1">Tanggal Lahir</p>
              <p class="font-bold text-gray-900">{{ selectedOffspring.birthDate }}</p>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div class="bg-blue-50 rounded-xl p-4">
                <p class="text-blue-600 text-sm mb-1">Jenis Kelamin</p>
                <p class="font-bold text-blue-700">{{ selectedOffspring.gender }}</p>
              </div>
              <div class="bg-purple-50 rounded-xl p-4">
                <p class="text-purple-600 text-sm mb-1">Berat</p>
                <p class="font-bold text-purple-700">{{ selectedOffspring.weight }} kg</p>
              </div>
            </div>

            <div class="bg-green-50 rounded-xl p-4">
              <p class="text-green-600 text-sm mb-1">Status Kesehatan</p>
              <p class="font-bold text-green-700">{{ selectedOffspring.status }}</p>
            </div>

            <div class="bg-linear-to-r from-emerald-500 to-teal-600 rounded-xl p-4 text-white">
              <p class="text-emerald-100 text-sm mb-1">Estimasi Nilai</p>
              <p class="text-2xl font-bold">
                Rp {{ selectedOffspring.value.toLocaleString('id-ID') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { useSheepStore } from '@/stores/sheepStore'
import { X } from 'lucide-vue-next'
import { storeToRefs } from 'pinia'

const sheepStore = useSheepStore()
const { selectedOffspring } = storeToRefs(sheepStore)

const closeModal = () => {
  sheepStore.closeOffspringModal()
}
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .bg-white,
.modal-leave-active .bg-white {
  transition: transform 0.3s ease;
}

.modal-enter-from .bg-white,
.modal-leave-to .bg-white {
  transform: scale(0.9);
}
</style>
