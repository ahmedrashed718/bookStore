import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

const API_BASE = 'http://localhost:3000'

export const useAuthStore = defineStore('auth', () => {
  const isAuthenticated = ref(false)
  const user = ref(null)

  // Admin login
  const adminLogin = (email, password) => {
    // Case-insensitive email check
    const normalizedEmail = email?.toLowerCase().trim()
    if (normalizedEmail === 'mad@admin.com' && password === 'MAD') {
      isAuthenticated.value = true
      user.value = { 
        name: 'Admin', 
        email: 'MAD@admin.com',
        role: 'admin' 
      }
      localStorage.setItem('isAuthenticated', 'true')
      localStorage.setItem('user', JSON.stringify(user.value))
      return { success: true }
    }
    return { success: false, error: 'Invalid admin credentials' }
  }

  // User login
  const userLogin = async (email, password) => {
    try {
      const response = await axios.get(`${API_BASE}/users?email=${email}`)
      const users = response.data
      
      if (users.length === 0) {
        return { success: false, error: 'User not found' }
      }

      const foundUser = users[0]
      if (foundUser.password === password) {
      isAuthenticated.value = true
      user.value = {
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email,
        avatarUrl: foundUser.avatarUrl || null,
        role: 'user'
      }
      localStorage.setItem('isAuthenticated', 'true')
      localStorage.setItem('user', JSON.stringify(user.value))
      return { success: true }
      } else {
        return { success: false, error: 'Incorrect password' }
      }
    } catch (err) {
      if (err.code === 'ECONNREFUSED' || err.message.includes('Network Error')) {
        return { success: false, error: 'Unable to connect to server. Please make sure JSON Server is running on port 3000.' }
      }
      return { success: false, error: 'An error occurred during login' }
    }
  }

  // User signup
  const userSignup = async (name, email, password) => {
    try {
      // Check if user already exists
      const checkResponse = await axios.get(`${API_BASE}/users?email=${email}`)
      if (checkResponse.data.length > 0) {
        return { success: false, error: 'Email already exists' }
      }

      // Create new user
      const newUser = {
        name,
        email,
        password,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }

      const response = await axios.post(`${API_BASE}/users`, newUser)
      
      isAuthenticated.value = true
      user.value = {
        id: response.data.id,
        name: response.data.name,
        email: response.data.email,
        avatarUrl: response.data.avatarUrl || null,
        role: 'user'
      }
      localStorage.setItem('isAuthenticated', 'true')
      localStorage.setItem('user', JSON.stringify(user.value))
      return { success: true }
    } catch (err) {
      if (err.code === 'ECONNREFUSED' || err.message.includes('Network Error')) {
        return { success: false, error: 'Unable to connect to server. Please make sure JSON Server is running on port 3000.' }
      }
      return { success: false, error: 'An error occurred during signup' }
    }
  }

  // Fetch user profile from database
  const fetchUserProfile = async (userId) => {
    try {
      const response = await axios.get(`${API_BASE}/users/${userId}`)
      return response.data
    } catch (err) {
      if (err.code === 'ECONNREFUSED' || err.message.includes('Network Error')) {
        throw new Error('Unable to connect to server. Please make sure JSON Server is running on port 3000.')
      }
      throw new Error('An error occurred while fetching user profile')
    }
  }

  // Update user profile
  const updateUserProfile = async (userId, profileData) => {
    try {
      // Get current user data
      const currentUserResponse = await axios.get(`${API_BASE}/users/${userId}`)
      const currentUser = currentUserResponse.data

      // Prepare update data (don't update password unless provided)
      const updateData = {
        ...currentUser,
        ...profileData,
        updatedAt: new Date().toISOString()
      }

      // If password is being changed, include it
      if (!profileData.password) {
        delete updateData.password
      }

      const response = await axios.put(`${API_BASE}/users/${userId}`, updateData)

      // Update local user state if this is the current user
      if (user.value?.id === userId) {
        user.value = {
          id: response.data.id,
          name: response.data.name,
          email: response.data.email,
          avatarUrl: response.data.avatarUrl || null,
          role: user.value.role
        }
        localStorage.setItem('user', JSON.stringify(user.value))
      }

      return { success: true, data: response.data }
    } catch (err) {
      if (err.code === 'ECONNREFUSED' || err.message.includes('Network Error')) {
        return { success: false, error: 'Unable to connect to server. Please make sure JSON Server is running on port 3000.' }
      }
      return { success: false, error: 'An error occurred while updating profile' }
    }
  }

  // Generic login method (for backward compatibility)
  const login = (email, password) => {
    return adminLogin(email, password)
  }

  const logout = () => {
    isAuthenticated.value = false
    user.value = null
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('user')
  }

  const checkAuth = () => {
    const storedAuth = localStorage.getItem('isAuthenticated')
    const storedUser = localStorage.getItem('user')
    if (storedAuth === 'true' && storedUser) {
      try {
        isAuthenticated.value = true
        user.value = JSON.parse(storedUser)
      } catch (e) {
        logout()
      }
    }
  }

  // Helper to check if user is admin
  const isAdmin = () => {
    return isAuthenticated.value && user.value?.role === 'admin'
  }

  // Helper to check if user is regular user
  const isUser = () => {
    return isAuthenticated.value && user.value?.role === 'user'
  }

  checkAuth()

  return {
    isAuthenticated,
    user,
    login,
    adminLogin,
    userLogin,
    userSignup,
    fetchUserProfile,
    updateUserProfile,
    logout,
    checkAuth,
    isAdmin,
    isUser
  }
})

