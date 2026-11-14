// src/stores/sheepStore.js
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { apiClient } from './apiClient'

export const useSheepStore = defineStore('sheep', () => {
  const sheepData = ref([])
  const sheepLoaded = ref(false)
  const productDetailCache = ref({})
  const healthDetailCache = ref({})
  const breedingDetailCache = ref({})
  const totalInvestment = ref(0)
  const totalInvestmentLoaded = ref(false)

  const fetchProduct = async (id_users, force = false) => {
    if (sheepLoaded.value && !force) return sheepData.value

    const response = await apiClient.get(`/mitra/${id_users}/products`, {
      headers: {
        Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`,
      },
    })

    sheepData.value = response.data.data
    sheepLoaded.value = true
    return sheepData.value
  }

  const fetchProductDetail = async (kode_product) => {
    const response = await apiClient.get(`/goats/${kode_product}`, {
      headers: {
        Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`,
      },
    })
    return response.data.data
  }

  const fetchTotalInvestment = async (id_users, force = false) => {
    if (totalInvestmentLoaded.value && !force) return totalInvestment.value

    const response = await apiClient.get(`/investasi/total/${id_users}`, {
      headers: {
        Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`,
      },
    })

    totalInvestment.value = response.data.data
    totalInvestmentLoaded.value = true
    return totalInvestment.value
  }

  const getDetailProduct = async (kode_product) => {
    if (productDetailCache.value[kode_product]) {
      return productDetailCache.value[kode_product]
    }

    const response = await apiClient.get(`/goats/${kode_product}`, {
      headers: {
        Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`,
      },
    })

    productDetailCache.value[kode_product] = response.data.data
    return response.data.data
  }

  const getDetailHealth = async (kode_kesehatan) => {
    if (healthDetailCache.value[kode_kesehatan]) {
      return healthDetailCache.value[kode_kesehatan]
    }
    const response = await apiClient.get(`/kesehatan/${kode_kesehatan}`, {
      headers: {
        Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`,
      },
    })

    healthDetailCache.value[kode_kesehatan] = response.data.data
    return response.data.data
  }

  const getDetailBreeding = async (kode_breeding) => {
    if (breedingDetailCache.value[kode_breeding]) {
      return breedingDetailCache.value[kode_breeding]
    }
    const response = await apiClient.get(`/breed/${kode_breeding}`, {
      headers: {
        Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`,
      },
    })
    breedingDetailCache.value = response.data.data
    return response.data.data
  }

  const getDashboardStats = async (kode_unik) => {
    const response = await apiClient.get(`/stats/${kode_unik}`, {
      headers: {
        Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`,
      },
    })
    return response.data.data
  }

  return {
    // API ready
    fetchProduct,
    fetchTotalInvestment,
    fetchProductDetail,
    getDetailProduct,
    sheepData,
    totalInvestment,
    fetchTotalInvestment,
    getDetailHealth,
    getDetailBreeding,
    getDashboardStats,
    // fetchInvestmentData,
    // fetchSheepData,
    // fetchSheepDetail
  }
})
