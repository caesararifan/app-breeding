import { defineStore } from 'pinia';
import { apiClient } from '../apiClient';

export const useInvestStore = defineStore('investStore', () => {
    const getInvestment = async () => {
        const response = await apiClient.get('/investment', {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });

        return response;
    };

    const addInvestment = async (investData) => {
        const response = await apiClient.post('/investment', investData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const getInvestbyId = async (kode_unik) => {
        const response = await apiClient.get(`/investment/${kode_unik}`, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        console.log(response.data);
        return response;
    };

    const updateInvest = async (kode_investasi, investData) => {
        const response = await apiClient.post(`/investment/${kode_investasi}?_method=PUT`, investData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response.data;
    };

    const deleteInvest = async (kode_unik) => {
        const response = await apiClient.post(
            `/investment/${kode_unik}?_method=DELETE`,
            {},
            {
                headers: {
                    Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
                }
            }
        );
        return response.data;
    };

    const getTotalInvest = async () => {
        const response = await apiClient.get('/invest/total', {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const addInvestProduct = async (itemData) => {
        const response = await apiClient.post('/invest/products', itemData);
        console.log(response.data.data);
        return response.data.data;
    };

    const cetakKuitansi = async (kode_investasi) => {
        const response = await apiClient.get(`/invest/${kode_investasi}/kuitansi`, {
            responseType: 'blob'
        });

        const blob = new Blob([response.data], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.download = `kuitansi-${kode_investasi}.pdf`;
        document.body.appendChild(link);
        link.click();

        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);

        return true;
    };

    return {
        getInvestment,
        addInvestment,
        getInvestbyId,
        updateInvest,
        deleteInvest,
        getTotalInvest,
        addInvestProduct,
        cetakKuitansi
    };
});
