import { defineStore } from 'pinia';
import { apiClient } from '../apiClient';

export const useSupplierStorage = defineStore('supplierStorage', () => {
    const getSupplier = async () => {
        const response = await apiClient.get('/supplier', {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const addSupplier = async (supplierData) => {
        const response = await apiClient.post('/supplier', supplierData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const getSupplierById = async (kode_supplier) => {
        const response = await apiClient.get(`/supplier/${kode_supplier}`, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const updateSupplier = async (kode_supplier, supplierData) => {
        const response = await apiClient.post(`/supplier/${kode_supplier}?_method=PUT`, supplierData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const deleteSupplier = async (kode_supplier) => {
        const response = await apiClient.post(
            `/supplier/${kode_supplier}?_method=DELETE`,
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
        getSupplier,
        getSupplierById,
        addSupplier,
        updateSupplier,
        deleteSupplier
    };
});
