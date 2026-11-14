<!-- src/views/Login.vue - FIXED VERSION -->
<template>
  <div
    class="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-50 via-emerald-50 to-teal-50 p-4"
  >
    <!-- Background Decorations -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        class="absolute top-0 right-0 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl -mr-48 -mt-48"
      ></div>
      <div
        class="absolute bottom-0 left-0 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl -ml-48 -mb-48"
      ></div>
    </div>

    <!-- Login Card -->
    <div class="relative w-full max-w-md">
      <!-- Logo Section -->
      <div class="text-center mb-8 animate-fadeIn">
        <div
          class="inline-flex items-center justify-center w-20 h-20 bg-linear-to-br from-orange-500 to-yellow-300 rounded-3xl shadow-2xl mb-4"
        >
          <img :src="logoNusaqu" alt="Logo Nusaqu" class="w-8 h-12" />
        </div>
        <h1 class="text-3xl font-bold text-gray-900 mb-2">Mitra Nusaqu</h1>
        <p class="text-gray-600">Breeding Management System</p>
      </div>

      <!-- Login Form Card -->
      <Card class="shadow-2xl border-0 animate-fadeIn" style="animation-delay: 0.1s">
        <template #content>
          <div class="p-6">
            <!-- Header -->
            <div class="text-center mb-8">
              <h2 class="text-2xl font-bold text-gray-900 mb-2">Selamat Datang</h2>
              <p class="text-gray-600">Masuk ke akun mitra Anda</p>
            </div>

            <!-- Form -->
            <form @submit.prevent="handleLogin" class="space-y-6">
              <!-- Username Field -->
              <div class="space-y-2">
                <label for="no_telp" class="block text-sm font-semibold text-gray-700">
                  No Telp
                </label>
                <div class="relative">
                  <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <i class="pi pi-user text-lg"></i>
                  </span>
                  <InputText
                    id="no_telp"
                    v-model="loginForm.no_telp"
                    placeholder="Masukkan no telepon anda"
                    class="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 transition-all"
                    :class="{ 'border-red-500': errors.no_telp }"
                  />
                </div>
                <small v-if="errors.no_telp" class="text-red-500 text-xs">
                  {{ errors.no_telp }}
                </small>
              </div>

              <!-- Password Field -->
              <div class="space-y-2">
                <label for="password" class="block text-sm font-semibold text-gray-700">
                  Password
                </label>
                <div class="relative">
                  <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10">
                    <i class="pi pi-lock text-lg"></i>
                  </span>
                  <Password
                    id="password"
                    v-model="loginForm.pass_users"
                    placeholder="Masukkan password Anda"
                    :feedback="false"
                    toggleMask
                    class="w-full"
                    input-class="w-full pl-12 pr-12 py-3"
                  >
                    <template #input="{ class: inputClass, ...inputProps }">
                      <input
                        :class="[
                          inputClass,
                          'w-full pl-12 pr-12 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-500 transition-all',
                          { 'border-red-500': errors.pass_users },
                        ]"
                        v-bind="inputProps"
                      />
                    </template>
                  </Password>
                </div>
                <small v-if="errors.pass_users" class="text-red-500 text-xs">
                  {{ errors.pass_users }}
                </small>
              </div>

              <!-- Remember Me & Forgot Password -->
              <div class="flex items-center justify-end">
                <RouterLink
                  to="/forgot-password"
                  class="text-sm font-medium text-orange-600 hover:text-yellow-300 transition-colors group flex items-center gap-1"
                >
                  <i class="pi pi-lock text-xs"></i>
                  <span class="underline-offset-2 group-hover:underline">Lupa password?</span>
                </RouterLink>
              </div>

              <!-- Error Message -->
              <Message v-if="errorMessage" severity="error" :closable="false" class="mb-4">
                {{ errorMessage }}
              </Message>

              <!-- Login Button -->
              <Button
                type="submit"
                label="Masuk"
                icon="pi pi-sign-in"
                :loading="loading"
                class="w-full py-3 bg-linear-to-r from-orange-500 to-amber-300 hover:from-orange-500 hover:to-amber-300 border-0 rounded-xl shadow-lg hover:shadow-xl transition-all text-lg font-semibold"
              />
            </form>
          </div>
        </template>
      </Card>

      <!-- Footer -->
      <div
        class="text-center mt-8 text-gray-600 text-sm animate-fadeIn"
        style="animation-delay: 0.2s"
      >
        <p>© 2026 Breeding Management System Nusaqu Indonesia</p>
        <p class="mt-1">All rights reserved</p>
      </div>
    </div>
  </div>
</template>
<script setup>
import logoNusaqu from '@/assets/logo_nusaqu.png'
import { useAuthStore } from '@/stores/authStore'
import Button from 'primevue/button'
import Card from 'primevue/card'
import InputText from 'primevue/inputtext'
import Message from 'primevue/message'
import Password from 'primevue/password'
import { useToast } from 'primevue/usetoast'
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()
const toast = useToast()

// Form state
const loginForm = reactive({
  no_telp: '',
  pass_users: '',
})

// Error state
const errors = reactive({
  no_telp: '',
  pass_users: '',
})

const loading = ref(false)
const errorMessage = ref('')

// Form validation
const validateForm = () => {
  let isValid = true
  errors.no_telp = ''
  errors.pass_users = ''
  errorMessage.value = ''

  if (!loginForm.no_telp.trim()) {
    errors.no_telp = 'Nomor Telepon harus diisi'
    isValid = false
  }

  if (!loginForm.pass_users.trim()) {
    errors.pass_users = 'Password harus diisi'
    isValid = false
  } else if (loginForm.pass_users.length < 6) {
    errors.pass_users = 'Password minimal 6 karakter'
    isValid = false
  }

  return isValid
}

// Handle login with Auth Store
const handleLogin = async () => {
  // Validate form
  if (!validateForm()) {
    return
  }

  loading.value = true
  errorMessage.value = ''

  try {
    const result = await authStore.login({
      no_telp: loginForm.no_telp,
      pass_users: loginForm.pass_users,
    })
    console.log(result)
    toast.add({
      severity: 'success',
      summary: 'Login Berhasil',
      detail: `Selamat datang ${result.user.nama_users}`,
      life: 3000,
    })

    setTimeout(() => {
      router.push('/')
    }, 800)
  } catch (error) {
    console.error('Login error:', error.response.data.message)
    errorMessage.value = error.response.data.message

    toast.add({
      severity: 'error',
      summary: 'Error',
      detail: 'Terjadi kesalahan saat login',
      life: 3000,
    })
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fadeIn {
  animation: fadeIn 0.5s ease-out forwards;
}

/* PrimeVue Input Custom Styles */
:deep(.p-inputtext) {
  width: 100%;
  transition: all 0.3s ease;
}

:deep(.p-inputtext:focus) {
  border-color: #10b981 !important;
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1) !important;
}

:deep(.p-password) {
  width: 100%;
}

:deep(.p-password input) {
  width: 100%;
}

:deep(.p-password .p-password-toggle-icon) {
  right: 1rem;
}

:deep(.p-button) {
  font-weight: 600;
  letter-spacing: 0.025em;
}

:deep(.p-checkbox) {
  width: 1.25rem;
  height: 1.25rem;
}

:deep(.p-checkbox .p-checkbox-box) {
  border-radius: 0.375rem;
}

:deep(.p-checkbox.p-checkbox-checked .p-checkbox-box) {
  background: linear-gradient(135deg, #10b981 0%, #14b8a6 100%);
  border-color: #10b981;
}

:deep(.p-message) {
  border-radius: 0.75rem;
  border: none;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
</style>
