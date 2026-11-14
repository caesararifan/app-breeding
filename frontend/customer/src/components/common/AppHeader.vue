<!-- src/components/common/AppHeader.vue -->
<template>
  <header class="bg-white shadow-md sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 py-4">
      <div class="flex items-center justify-between">
        <RouterLink to="/" class="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div class="p-2 rounded-xl">
            <img :src="logoNusaqu" alt="Logo Nusaqu" />
          </div>
          <div>
            <h1 class="text-lg font-bold text-gray-900">Sheep Breeding</h1>
            <p class="text-xs text-gray-500">Management System</p>
          </div>
        </RouterLink>

        <!-- USER INFO -->
        <div v-if="authStore.isLogin" class="flex items-center gap-4">
          <!-- LOGOUT LOADING OVERLAY -->
          <transition name="fade">
            <div
              v-if="isLoggingOut"
              class="fixed inset-0 z-9999 bg-white/70 backdrop-blur-xs flex items-center justify-center"
            >
              <div class="flex flex-col items-center gap-4">
                <!-- Spinner -->
                <div class="relative w-12 h-12">
                  <span class="absolute inset-0 rounded-full border-4 border-emerald-200"></span>
                  <span
                    class="absolute inset-0 rounded-full border-4 border-emerald-600 border-t-transparent animate-spin"
                  ></span>
                </div>

                <!-- Text -->
                <p class="text-sm font-semibold text-emerald-700 tracking-wide">Logging out...</p>
              </div>
            </div>
          </transition>

          <button
            :disabled="isLoggingOut"
            @click="handleLogout"
            class="bg-red-500 hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-xl font-semibold transition flex items-center gap-2"
          >
            <i class="pi pi-sign-out"></i>
            Logout
          </button>
        </div>

        <!-- LOGIN BUTTON -->
        <div v-else class="flex items-center gap-4">
          <RouterLink to="/login">
            <button
              class="bg-orange-500 hover:bg-amber-300 text-white px-4 py-2 rounded-xl font-semibold transition"
            >
              Login
            </button>
          </RouterLink>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import logoNusaqu from '@/assets/logo_nusaqu.png'
import { useAuthStore } from '@/stores/authStore'
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
const isLoggingOut = ref(false)

const router = useRouter()
const authStore = useAuthStore()

const handleLogout = async () => {
  isLoggingOut.value = true

  try {
    await authStore.logout()
    setTimeout(() => {
      router.push('/')
      isLoggingOut.value = false
    }, 800)
  } catch (e) {
    isLoggingOut.value = false
  }
}
</script>
<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
