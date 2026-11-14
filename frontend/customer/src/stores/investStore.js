import { defineStore } from 'pinia'
import { ref } from 'vue'
import { apiClient } from './apiClient'

export const useInvestStore = defineStore('invest', () => {
  const investData = ref([])
  const investDetailCache = ref({})
  const investLoaded = ref(false)

  const getRiwayatInvestasi = async (id_users, force = false) => {
    if (investLoaded.value && !force) return investData.value

    const response = await apiClient.get(`/riwayat/${id_users}`, {
      headers: {
        Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`,
      },
    })

    investData.value = response.data.data
    investLoaded.value = true
    return investData.value
  }

  const getDetailInvestasi = async (kode_investasi) => {
    if (investDetailCache.value[kode_investasi]) {
      return investDetailCache.value[kode_investasi]
    }
    const response = await apiClient.get(`/investment/${kode_investasi}`, {
      headers: {
        Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`,
      },
    })

    investDetailCache.value[kode_investasi] = response.data.data
    return response.data.data
  }

  return {
    investData,
    investLoaded,
    getDetailInvestasi,
    getRiwayatInvestasi,
  }
})
