import { defineStore } from 'pinia';
import { apiClient } from '../apiClient';

export const useTimbanganStorage = defineStore('timbanganStore', () => {
    const getTimbangan = async () => {
        const response = await apiClient.get('/timbangan', {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const addTimbangan = async (timbanganData) => {
        const response = await apiClient.post('/timbangan', timbanganData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const getTimbanganById = async (kode_timbangan) => {
        const response = await apiClient.get(`/timbangan/${kode_timbangan}`, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const updateTimbangan = async (kode_timbangan, timbanganData) => {
        const response = await apiClient.post(`/timbangan/${kode_timbangan}?_method=PUT`, timbanganData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const deleteTimbangan = async (kode_timbangan) => {
        const response = await apiClient.post(
            `/timbangan/${kode_timbangan}?_method=DELETE`,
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
        getTimbangan,
        getTimbanganById,
        addTimbangan,
        updateTimbangan,
        deleteTimbangan
    };
});
