import { defineStore } from 'pinia';
import { apiClient } from '../apiClient';

export const useKesehatanStore = defineStore('kesehatanStore', () => {
    const getHealth = async () => {
        const response = await apiClient.get(`/kesehatan`, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const addHealth = async (healthData) => {
        const response = await apiClient.post(`/kesehatan`, healthData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const getHealthById = async (kode_kesehatan) => {
        const response = await apiClient.get(`/kesehatan/${kode_kesehatan}`, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const updateHealth = async (kode_kesehatan, kesehatanData) => {
        const response = await apiClient.post(`/kesehatan/${kode_kesehatan}?_method=PUT`, kesehatanData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const deleteHealth = async (kode_kesehatan) => {
        const response = await apiClient.post(
            `/kesehatan/${kode_kesehatan}?_method=DELETE`,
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
        getHealth,
        addHealth,
        getHealthById,
        updateHealth,
        deleteHealth
    };
});
