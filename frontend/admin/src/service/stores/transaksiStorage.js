import { defineStore } from 'pinia';
import { apiClient } from '../apiClient';

export const useTransaksiStore = defineStore('transaksiStore', () => {
    const getTransaksi = async () => {
        const response = await apiClient.get('/transaksi', {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const addTransaksi = async (transaksiData) => {
        const response = await apiClient.post('/transaksi', transaksiData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const getTransaksiById = async (kode_transaksi) => {
        const response = await apiClient.get(`/transaksi/${kode_transaksi}`, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const updateTransaksi = async (kode_transaksi, transaksiData) => {
        const response = await apiClient.post(`/transaksi/${kode_transaksi}?_method=PUT`, transaksiData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const deleteTransaksi = async (kode_transaksi) => {
        const response = await apiClient.post(
            `/transaksi/${kode_transaksi}?_method=DELETE`,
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
        getTransaksi,
        getTransaksiById,
        addTransaksi,
        updateTransaksi,
        deleteTransaksi
    };
});
