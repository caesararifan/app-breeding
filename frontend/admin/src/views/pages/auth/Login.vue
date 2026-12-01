<script setup>
import FloatingConfigurator from '@/components/FloatingConfigurator.vue';
import router from '@/router';
import { useAuthStore } from '@/service/stores/authStorage';

import { reactive, ref } from 'vue';

const lazyLoad = ref(false);

const authStorage = useAuthStore();

const user = reactive({
    no_telp: '',
    pass_users: ''
});

const handleLogin = async () => {
    lazyLoad.value = !lazyLoad.value;
    try {
        const response = await authStorage.LoginUser(user);
        console.log('Login Successful');
        console.log(response);
        router.push('/');
    } catch (error) {
        console.error('Login Failed:', error);
    } finally {
        lazyLoad.value = !lazyLoad.value;
    }
};
</script>

<template>
    <FloatingConfigurator />
    <div v-if="!lazyLoad" class="w-72">
        <div class="bg-surface-50 dark:bg-surface-950 flex items-center justify-center min-h-screen min-w-screen overflow-hidden">
            <form @submit.prevent="handleLogin">
                <div class="flex flex-col items-center justify-center">
                    <div style="border-radius: 56px; padding: 0.3rem; background: linear-gradient(180deg, var(--primary-color) 10%, rgba(33, 150, 243, 0) 30%)">
                        <div class="w-full bg-surface-0 dark:bg-surface-900 py-20 px-8 sm:px-20" style="border-radius: 53px">
                            <div class="text-center mb-8">
                                <!-- SVG logo tetap -->
                                <div class="text-surface-900 dark:text-surface-0 text-3xl font-medium mb-4">Welcomes to NusaQu!</div>
                                <span class="text-muted-color font-medium">Sign in to continue</span>
                            </div>
                            <div>
                                <label for="email1" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2"> Email / No Telp </label>
                                <InputText id="email1" type="number" placeholder="nama_users" class="w-full md:w-120 mb-8" v-model="user.no_telp" />

                                <label for="password1" class="block text-surface-900 dark:text-surface-0 font-medium text-xl mb-2"> Password </label>
                                <Password id="password1" v-model="user.pass_users" placeholder="pass_users" :toggleMask="true" class="mb-4" fluid :feedback="false" />

                                <Button type="submit" label="Sign In" class="w-full"></Button>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    </div>
    <div v-else class="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div class="flex flex-col items-center gap-4">
            <ProgressSpinner strokeWidth="4" animationDuration=".8s" style="width: 60px; height: 60px" />
            <span class="text-white font-medium text-sm"> Mohon tunggu... </span>
        </div>
    </div>
</template>

<style scoped>
.pi-eye {
    transform: scale(1.6);
    margin-right: 1rem;
}

.pi-eye-slash {
    transform: scale(1.6);
    margin-right: 1rem;
}

.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
