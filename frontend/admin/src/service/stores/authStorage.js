import { defineStore } from 'pinia';
import { ref } from 'vue';
import { apiClient } from '../apiClient';

export const useAuthStore = defineStore('counter', () => {
    const tokenUser = ref(localStorage.getItem('token') ? JSON.parse(localStorage.getItem('token')) : null);

    const fetchUsers = async () => {
        try {
            const token = JSON.parse(localStorage.getItem('token'));

            const response = await apiClient.get('/mitra', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            return response.data.data;
        } catch (error) {
            throw error.response?.data ?? error;
        }
    };

    const LoginUser = async (inputData) => {
        try {
            const { no_telp, pass_users } = inputData;
            const { data } = await apiClient.post('/auth/login', {
                no_telp,
                pass_users
            });

            tokenUser.value = data.token;
            localStorage.setItem('token', JSON.stringify(tokenUser.value));
            return data;
        } catch (error) {
            throw new Error(error.data);
        }
    };

    const LogoutUser = async () => {
        const rawToken = localStorage.getItem('token');
        const token = rawToken ? JSON.parse(rawToken) : null;

        try {
            if (token) {
                const response = await apiClient.post(
                    '/auth/logout',
                    {},
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                return response;
            }
        } finally {
            tokenUser.value = null;
            localStorage.removeItem('token');
        }
    };

    return {
        LoginUser,
        fetchUsers,
        LogoutUser
    };
});
