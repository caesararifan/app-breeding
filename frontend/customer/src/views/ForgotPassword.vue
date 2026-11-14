<template>
  <div
    class="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-linear-to-br from-orange-50 via-amber-50 to-yellow-50"
  >
    <!-- Animated background elements -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        class="absolute top-20 left-10 w-72 h-72 bg-orange-200/30 rounded-full blur-3xl animate-float"
      ></div>
      <div
        class="absolute bottom-20 right-10 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl animate-float-delayed"
      ></div>
      <div
        class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-yellow-200/20 rounded-full blur-3xl animate-pulse-slow"
      ></div>
    </div>

    <div class="relative w-full max-w-md">
      <!-- Main Card with glass morphism effect -->
      <div
        class="backdrop-blur-xl bg-white/80 rounded-3xl shadow-2xl border border-white/60 overflow-hidden"
      >
        <!-- Top accent bar -->
        <div class="h-1.5 bg-linear-to-r from-orange-500 via-amber-400 to-yellow-500"></div>

        <div class="p-8 sm:p-10">
          <!-- Header with icon -->
          <div class="text-center mb-8">
            <div
              class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-linear-to-br from-orange-500 to-amber-500 shadow-lg mb-4 animate-bounce-gentle"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-8 w-8 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
                />
              </svg>
            </div>
            <h2 class="text-3xl font-bold text-gray-900 mb-2 tracking-tight">Lupa Password?</h2>
            <p class="text-gray-600">Tidak masalah, kami akan mengirimkan link reset untuk Anda</p>
          </div>

          <form @submit.prevent="handleForgot" class="space-y-6">
            <!-- Phone Input with enhanced styling -->
            <div class="space-y-2">
              <label class="block text-sm font-semibold text-gray-700 mb-2"> Nomor Telepon </label>
              <div class="relative group">
                <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-5 w-5 text-gray-400 group-focus-within:text-orange-500 transition-colors"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <InputText
                  v-model="no_telp"
                  placeholder="Contoh: 08123456789"
                  class="w-full pl-12 pr-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition-all duration-200 text-gray-900 placeholder:text-gray-400"
                />
              </div>
            </div>

            <!-- Success Message -->
            <Transition
              enter-active-class="transition ease-out duration-300"
              enter-from-class="opacity-0 transform scale-95"
              enter-to-class="opacity-100 transform scale-100"
              leave-active-class="transition ease-in duration-200"
              leave-from-class="opacity-100 transform scale-100"
              leave-to-class="opacity-0 transform scale-95"
            >
              <div
                v-if="message"
                class="p-4 rounded-xl bg-linear-to-r from-emerald-50 to-teal-50 border-l-4 border-emerald-500"
              >
                <div class="flex items-center gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-5 w-5 text-emerald-600 shrink-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  <p class="text-sm font-medium text-emerald-800">{{ message }}</p>
                </div>
              </div>
            </Transition>

            <!-- Submit Button -->
            <Button
              type="submit"
              :loading="loading"
              class="w-full py-4 bg-linear-to-r from-orange-500 via-amber-500 to-yellow-500 hover:from-orange-600 hover:via-amber-600 hover:to-yellow-600 border-0 rounded-xl font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <span v-if="!loading" class="flex items-center justify-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
                Kirim Link Reset
              </span>
            </Button>
          </form>

          <!-- Back to Login -->
          <div class="mt-8 text-center">
            <RouterLink
              to="/login"
              class="inline-flex items-center gap-2 text-sm font-medium text-orange-600 hover:text-orange-700 transition-colors group"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-4 w-4 transform group-hover:-translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Kembali ke Login
            </RouterLink>
          </div>
        </div>
      </div>

      <!-- Helper text below card -->
      <div class="mt-6 text-center">
        <p class="text-sm text-gray-600">
          Pastikan nomor telepon yang Anda masukkan terdaftar di sistem kami
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '@/stores/authStore'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const no_telp = ref('')
const loading = ref(false)
const message = ref('')

const handleForgot = async () => {
  if (!no_telp.value) return

  loading.value = true
  message.value = ''

  try {
    const res = await authStore.forgotPassword({
      no_telp: no_telp.value,
    })

    /**
     * Backend seharusnya return:
     * {
     *   token: "xxxxx"
     * }
     */

    if (res.token) {
      router.push(`/reset-password?token=${res.token}`)
    } else if (res.reset_link) {
      // fallback kalau backend masih kirim full link
      window.location.href = res.reset_link
    }
  } catch (error) {
    message.value = error.response?.data?.message || 'Nomor tidak ditemukan'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
@keyframes float {
  0%,
  100% {
    transform: translateY(0) translateX(0);
  }
  50% {
    transform: translateY(-20px) translateX(10px);
  }
}

@keyframes float-delayed {
  0%,
  100% {
    transform: translateY(0) translateX(0);
  }
  50% {
    transform: translateY(20px) translateX(-10px);
  }
}

@keyframes bounce-gentle {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}

@keyframes pulse-slow {
  0%,
  100% {
    opacity: 0.3;
  }
  50% {
    opacity: 0.5;
  }
}

.animate-float {
  animation: float 8s ease-in-out infinite;
}

.animate-float-delayed {
  animation: float-delayed 10s ease-in-out infinite;
}

.animate-bounce-gentle {
  animation: bounce-gentle 2s ease-in-out infinite;
}

.animate-pulse-slow {
  animation: pulse-slow 4s ease-in-out infinite;
}
</style>
