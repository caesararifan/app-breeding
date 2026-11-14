import { defineStore } from 'pinia';
import { apiClient } from '../apiClient';

export const useBirthStorage = defineStore('birthStore', () => {
    const getBirth = async () => {
        const response = await apiClient.get('/birth', {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });

        return response;
    };

    const addBirth = async (birthData) => {
        const response = await apiClient.post('/birth', birthData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const getBirthbyId = async (kode_kelahiran) => {
        const response = await apiClient.get(`/birth/${kode_kelahiran}`, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const updateBirth = async (kode_kelahiran, birthData) => {
        const response = await apiClient.post(`/birth/${kode_kelahiran}?_method=PUT`, birthData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const deleteBirth = async (kode_kelahiran) => {
        const response = await apiClient.post(
            `/birth/${kode_kelahiran}?_method=DELETE`,
            {},
            {
                headers: {
                    Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
                }
            }
        );
        return response;
    };

    return {
        getBirth,
        addBirth,
        getBirthbyId,
        updateBirth,
        deleteBirth
    };
});
