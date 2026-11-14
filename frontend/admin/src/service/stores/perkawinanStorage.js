import { defineStore } from 'pinia';
import { apiClient } from '../apiClient';

export const useBreedingStore = defineStore('breedingStore', () => {
    const getBreeding = async () => {
        const response = await apiClient.get('/breed', {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const addBreeding = async (breedingData) => {
        const response = await apiClient.post('/breed', breedingData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const getBreedingbyId = async (kode_breeding) => {
        const response = await apiClient.get(`/breed/${kode_breeding}`, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const updateBreeding = async (kode_breeding, breedingData) => {
        const response = await apiClient.post(`/breed/${kode_breeding}?_method=PUT`, breedingData, {
            headers: {
                Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        return response;
    };

    const deleteBreeding = async (kode_breeding) => {
        const response = await apiClient.post(
            `/breed/${kode_breeding}?_method=DELETE`,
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
        getBreeding,
        getBreedingbyId,
        addBreeding,
        updateBreeding,
        deleteBreeding
    };
});
