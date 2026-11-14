import { defineStore } from 'pinia';
import { apiClient } from '../apiClient';

export const useKandangStore = defineStore('kandangStore', () => {
    const fetchKandangs = async () => {
        try {
            const response = await apiClient.get('/kandang');
            return response.data.data;
        } catch (error) {
            throw new Error(error.data);
        }
    };

    const addKandang = async (kandangData) => {
        const response = await apiClient.post('/kandang', kandangData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const getKandangById = async (kode_kandang) => {
        const response = await apiClient.get(`/kandang/${kode_kandang}`, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const updateKandang = async (kode_kandang, kandangData) => {
        const response = await apiClient.post(`/kandang/${kode_kandang}?_method=PUT`, kandangData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const deleteKandang = async (kode_kandang) => {
        const response = await apiClient.post(
            `/kandang/${kode_kandang}?_method=DELETE`,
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
        fetchKandangs,
        addKandang,
        getKandangById,
        updateKandang,
        deleteKandang
    };
});
