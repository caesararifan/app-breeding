import { defineStore } from 'pinia';
import { apiClient } from '../apiClient';

export const usePregnantStore = defineStore('pregnantStore', () => {
    const getPregnant = async () => {
        const response = await apiClient.get(`/pregnant`, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const addPregnant = async (kelahiranData) => {
        const response = await apiClient.post(`/pregnant`, kelahiranData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const getPregnantById = async (kode_kelahiran) => {
        const response = await apiClient.get(`/pregnant/${kode_kelahiran}`, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const updatePregnant = async (kode_kelahiran, kelahiranData) => {
        const response = await apiClient.post(`/pregnant/${kode_kelahiran}?_method=PUT`, kelahiranData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const deletePregnant = async (kode_kelahiran) => {
        const response = await apiClient.post(
            `/pregnant/${kode_kelahiran}?_method=DELETE`,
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
        getPregnant,
        getPregnantById,
        addPregnant,
        updatePregnant,
        deletePregnant
    };
});
