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
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h2 class="text-3xl font-bold text-gray-900 mb-2 tracking-tight">Reset Password</h2>
            <p class="text-gray-600">Buat password baru yang kuat dan aman</p>
          </div>

          <form @submit.prevent="handleReset" class="space-y-5">
            <!-- Password Input -->
            <div class="space-y-2">
              <label class="block text-sm font-semibold text-gray-700 mb-2"> Password Baru </label>
              <div class="relative group">
                <div
                  class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10"
                >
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
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <Password
                  v-model="password"
                  placeholder="Minimal 8 karakter"
                  toggleMask
                  :feedback="false"
                  class="w-full password-field"
                  inputClass="w-full pl-12 pr-12 py-3.5 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition-all duration-200"
                  pt:input:class="w-full pl-12 pr-12 py-3.5 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition-all duration-200 text-gray-900"
                />
              </div>
              <p class="text-xs text-gray-500 mt-1 ml-1">
                Gunakan minimal 8 karakter dengan kombinasi huruf dan angka
              </p>
            </div>

            <!-- Confirm Password Input -->
            <div class="space-y-2">
              <label class="block text-sm font-semibold text-gray-700 mb-2">
                Konfirmasi Password
              </label>
              <div class="relative group">
                <div
                  class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10"
                >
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
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <Password
                  v-model="password_confirmation"
                  placeholder="Ulangi password baru"
                  toggleMask
                  :feedback="false"
                  class="w-full password-field"
                  inputClass="w-full pl-12 pr-12 py-3.5 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition-all duration-200"
                  pt:input:class="w-full pl-12 pr-12 py-3.5 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition-all duration-200 text-gray-900"
                />
              </div>
            </div>

            <!-- Password Match Indicator -->
            <Transition
              enter-active-class="transition ease-out duration-300"
              enter-from-class="opacity-0 transform scale-95"
              enter-to-class="opacity-100 transform scale-100"
              leave-active-class="transition ease-in duration-200"
              leave-from-class="opacity-100 transform scale-100"
              leave-to-class="opacity-0 transform scale-95"
            >
              <div
                v-if="password && password_confirmation && password === password_confirmation"
                class="p-3 rounded-xl bg-linear-to-r from-emerald-50 to-teal-50 border-l-4 border-emerald-500"
              >
                <div class="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-4 w-4 text-emerald-600 shrink-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  <p class="text-xs font-medium text-emerald-800">Password cocok!</p>
                </div>
              </div>
            </Transition>

            <!-- Submit Button -->
            <Button
              type="submit"
              :loading="loading"
              :disabled="!password || !password_confirmation || password !== password_confirmation"
              class="w-full py-4 bg-linear-to-r from-orange-500 via-amber-500 to-yellow-500 hover:from-orange-600 hover:via-amber-600 hover:to-yellow-600 border-0 rounded-xl font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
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
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Reset Password
              </span>
            </Button>
          </form>

          <!-- Security Note -->
          <div class="mt-6 p-4 rounded-xl bg-blue-50 border border-blue-100">
            <div class="flex gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5 text-blue-600 shrink-0 mt-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div>
                <p class="text-sm font-medium text-blue-900 mb-1">Tips Keamanan</p>
                <p class="text-xs text-blue-700 leading-relaxed">
                  Jangan bagikan password Anda kepada siapapun. Gunakan kombinasi huruf besar, huruf
                  kecil, angka, dan simbol untuk keamanan maksimal.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Helper text below card -->
      <div class="mt-6 text-center">
        <p class="text-sm text-gray-600">Setelah reset, Anda akan diarahkan ke halaman login</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '@/stores/authStore'
import Button from 'primevue/button'
import Password from 'primevue/password'
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const authStore = useAuthStore()
const route = useRoute()
const router = useRouter()

const password = ref('')
const password_confirmation = ref('')
const loading = ref(false)
const token = ref('')

onMounted(() => {
  token.value = route.query.token
})

const handleReset = async () => {
  if (password.value !== password_confirmation.value) {
    return
  }

  loading.value = true
  try {
    await authStore.resetPassword({
      token: token.value,
      password: password.value,
      password_confirmation: password_confirmation.value,
    })
    router.push('/login')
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

/* Override PrimeVue Password styles */
:deep(.p-password) {
  width: 100%;
}

:deep(.p-password input) {
  width: 100%;
  padding-left: 3rem !important;
  padding-right: 3rem !important;
}

:deep(.p-password-toggle-icon) {
  color: #9ca3af;
}

:deep(.p-password-toggle-icon:hover) {
  color: #f97316;
}
</style>
