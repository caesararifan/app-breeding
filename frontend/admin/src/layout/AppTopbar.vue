<script setup>
import { useLayout } from '@/layout/composables/layout';
import { useAuthStore } from '@/service/stores/authStorage';
import { computed } from 'vue';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();
const isLoggedIn = computed(() => {
    return !!localStorage.getItem('token');
});

const logout = async () => {
    try {
        await authStore.LogoutUser();
    } finally {
        router.push('/auth/login');
    }
};

const { toggleMenu, toggleDarkMode, isDarkTheme } = useLayout();
</script>

<template>
    <div class="layout-topbar">
        <div class="layout-topbar-logo-container">
            <button class="layout-menu-button layout-topbar-action" @click="toggleMenu">
                <i class="pi pi-bars"></i>
            </button>
            <router-link to="/" class="layout-topbar-logo">
                <img src="/src/assets/logo_nusaqu.png" alt="Logo Nusaqu" class="w-5 h-8" />

                <span class="font-bold text-amber-300">nusaQu</span>
            </router-link>
        </div>

        <div class="layout-topbar-actions">
            <div class="layout-config-menu">
                <button type="button" class="layout-topbar-action" @click="toggleDarkMode">
                    <i :class="['pi', { 'pi-moon': isDarkTheme, 'pi-sun': !isDarkTheme }]"></i>
                </button>
                <!-- <div class="relative">
                    <button
                        v-styleclass="{ selector: '@next', enterFromClass: 'hidden', enterActiveClass: 'animate-scalein', leaveToClass: 'hidden', leaveActiveClass: 'animate-fadeout', hideOnOutsideClick: true }"
                        type="button"
                        class="layout-topbar-action layout-topbar-action-highlight"
                    >
                        <i class="pi pi-palette"></i>
                    </button>
                    <AppConfigurator />
                </div> -->
            </div>
            <div class="layout-config-menu">
                <!-- <div class="layout-topbar-menu-content"> -->
                <!-- BELUM LOGIN -->
                <router-link v-if="!isLoggedIn" to="/auth/login">
                    <button type="button" class="layout-topbar-action">
                        <i class="pi pi-user"></i>
                        <span>Login</span>
                    </button>
                </router-link>

                <!-- SUDAH LOGIN -->
                <button v-else type="button" class="layout-topbar-action" @click="logout">
                    <i class="pi pi-sign-out" style="color: red"></i>
                    <span>Logout</span>
                </button>
                <!-- </div> -->
            </div>
        </div>
    </div>
</template>
