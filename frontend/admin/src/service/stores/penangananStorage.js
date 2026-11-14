import { defineStore } from 'pinia';
import { apiClient } from '../apiClient';

export const usePenangananStore = defineStore('penangananStore', () => {
    const getPenanganan = async () => {
        const response = await apiClient.get('/penanganan', {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const addPenanganan = async (penangananData) => {
        const response = await apiClient.post(`/penanganan`, penangananData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const getPenangananById = async (kode_penanganan) => {
        const response = await apiClient.get(`/penanganan/${kode_penanganan}`, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const updatePenanganan = async (kode_penanganan, penangananData) => {
        const response = await apiClient.post(`/penanganan/${kode_penanganan}?_method=PUT`, penangananData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const deletePenaganan = async (kode_penanganan) => {
        const response = await apiClient.post(
            `/penanganan/${kode_penanganan}?_method=DELETE`,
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
        getPenanganan,
        getPenangananById,
        addPenanganan,
        updatePenanganan,
        deletePenaganan
    };
});
