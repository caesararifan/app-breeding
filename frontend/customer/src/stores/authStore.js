import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { apiClient } from './apiClient'

export const useAuthStore = defineStore('auth', () => {
  const tokenUser = ref(
    localStorage.getItem('token') ? JSON.parse(localStorage.getItem('token')) : null,
  )
  const idUser = ref(
    localStorage.getItem('userID') ? JSON.parse(localStorage.getItem('userID')) : null,
  )
  const username = ref(
    localStorage.getItem('username') ? JSON.parse(localStorage.getItem('username')) : null,
  )

  const isLogin = computed(() => !!tokenUser.value)
  const login = async (userData) => {
    try {
      const response = await apiClient.post('/auth/login', userData)

      const { token, user } = response.data

      tokenUser.value = token
      idUser.value = user.id_users
      username.value = user.nama_users

      localStorage.setItem('token', JSON.stringify(token))
      localStorage.setItem('userID', JSON.stringify(user.id_users))
      localStorage.setItem('username', JSON.stringify(user.nama_users))

      return response.data
    } catch (error) {
      console.error('Login error:', error.response)
      throw error
    }
  }

  // =========================
  // FORGOT PASSWORD
  // =========================
  const forgotPassword = async (data) => {
    try {
      const response = await apiClient.post('/auth/forgot-password', data)
      return response.data
    } catch (error) {
      throw error
    }
  }

  // =========================
  // RESET PASSWORD
  // =========================
  const resetPassword = async (data) => {
    try {
      const response = await apiClient.post('/auth/reset-password', data)
      return response.data
    } catch (error) {
      throw error
    }
  }

  const logout = async () => {
    try {
      await apiClient.post('/auth/logout', '', {
        headers: {
          Authorization: `Bearer ${tokenUser.value}`,
        },
      })
    } catch (error) {
      console.log(error.response)
    } finally {
      tokenUser.value = null
      idUser.value = null
      username.value = null

      localStorage.clear()
    }
  }

  return {
    tokenUser,
    idUser,
    username,
    isLogin,
    login,
    logout,
    forgotPassword,
    resetPassword,
  }
})
