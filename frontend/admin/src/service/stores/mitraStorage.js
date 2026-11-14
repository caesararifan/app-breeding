import { defineStore } from 'pinia';
import { apiClient } from '../apiClient';

export const useMitraStore = defineStore('mitraStore', () => {
    const getMitra = async () => {
        const response = await apiClient.get('/mitra', {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const addMitra = async (mitraData) => {
        const response = await apiClient.post('/mitra', mitraData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response.data;
    };

    const getMitraById = async (kode_unik) => {
        const response = await apiClient.get(`/mitra/${kode_unik}`, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response.data;
    };

    const updateMitra = async (kode_unik, mitraData) => {
        const response = await apiClient.post(`/mitra/${kode_unik}?_method=PUT`, mitraData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response.data;
    };

    const deleteMitra = async (kode_unik) => {
        const response = await apiClient.post(
            `/mitra/${kode_unik}?_method=DELETE`,
            {},
            {
                headers: {
                    Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
                }
            }
        );
        return response.data;
    };

    const getProductByMitra = async (kode_unik) => {
        return await apiClient.get(`/mitra/${kode_unik}/products`, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
    };

    const getTotalMitra = async () => {
        return await apiClient.get('/investor/total', {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
    };

    return {
        getMitra,
        addMitra,
        getMitraById,
        updateMitra,
        deleteMitra,
        getProductByMitra,
        getTotalMitra
    };
});
