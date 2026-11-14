import { defineStore } from 'pinia';
import { apiClient } from '../apiClient';

export const useProductStore = defineStore('productStore', () => {
    const getProducts = async () => {
        const response = await apiClient.get('/goats', {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const addProduct = async (productData) => {
        const response = await apiClient.post('/goats', productData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response.data;
    };

    const getProductById = async (id) => {
        const response = await apiClient.get(`/goats/${id}`, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response.data;
    };

    const updateProduct = async (id, productData) => {
        const response = await apiClient.post(`/goats/${id}?_method=PUT`, productData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response.data;
    };

    const deleteProduct = async (kode_product) => {
        const response = await apiClient.post(
            `/goats/${kode_product}?_method=DELETE`,
            {},
            {
                headers: {
                    Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
                }
            }
        );
        return response.data;
    };

    const getTotalOfProduct = async () => {
        const response = await apiClient.get(`/goats/total`, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });

        return response.data.data;
    };

    const getRecentSales = async () => {
        const response = await apiClient.get(`/product/recent`);
        return response.data.data;
    };

    const getBestSelling = async () => {
        const response = await apiClient.get(`/product/best`);
        return response.data.data;
    };
    return {
        getProducts,
        addProduct,
        getProductById,
        updateProduct,
        deleteProduct,
        getTotalOfProduct,
        getRecentSales,
        getBestSelling
    };
});
