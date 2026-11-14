import { defineStore } from 'pinia';
import { apiClient } from '../apiClient';

export const useObatStore = defineStore('obatStore', () => {
    const getObat = async () => {
        const response = await apiClient.get('/obat', {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const addObat = async (obatData) => {
        const response = await apiClient.post(`/obat`, obatData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const getObatById = async (kode_obat) => {
        const response = await apiClient.get(`/obat/${kode_obat}`, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const updateObat = async (kode_obat, obatData) => {
        const response = await apiClient.post(`/obat/${kode_obat}?_method=PUT`, obatData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const deleteObat = async (kode_obat) => {
        const response = await apiClient.post(
            `/obat/${kode_obat}?_method=DELETE`,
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
        getObat,
        getObatById,
        addObat,
        updateObat,
        deleteObat
    };
});
