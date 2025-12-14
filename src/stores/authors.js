import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

const API_BASE = 'http://localhost:3000'

export const useAuthorsStore = defineStore('authors', () => {
  const authors = ref([])
  const currentAuthor = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const fetchList = async (searchTerm = '') => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.get(`${API_BASE}/authors`)
      let filtered = response.data
      
      if (searchTerm) {
        const term = searchTerm.toLowerCase()
        filtered = filtered.filter(author =>
          author.name.toLowerCase().includes(term)
        )
      }
      
      authors.value = filtered
    } catch (err) {
      if (err.code === 'ECONNREFUSED' || err.message.includes('Network Error')) {
        error.value = 'Network Error: Unable to connect to the server. Please make sure JSON Server is running on port 3000.'
      } else if (err.response) {
        error.value = `Error: ${err.response.status} ${err.response.statusText}`
      } else {
        error.value = err.message || 'An error occurred while fetching authors'
      }
      console.error('Error fetching authors:', err)
    } finally {
      loading.value = false
    }
  }

  const fetchById = async (id) => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.get(`${API_BASE}/authors/${id}`)
      currentAuthor.value = response.data
      return response.data
    } catch (err) {
      error.value = err.message
      console.error('Error fetching author:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  const create = async (authorData) => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.post(`${API_BASE}/authors`, {
        ...authorData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      })
      authors.value.push(response.data)
      return response.data
    } catch (err) {
      error.value = err.message
      console.error('Error creating author:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  const update = async (id, authorData) => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.put(`${API_BASE}/authors/${id}`, {
        ...authorData,
        updatedAt: new Date().toISOString()
      })
      const index = authors.value.findIndex(a => a.id === id)
      if (index !== -1) {
        authors.value[index] = response.data
      }
      if (currentAuthor.value?.id === id) {
        currentAuthor.value = response.data
      }
      return response.data
    } catch (err) {
      error.value = err.message
      console.error('Error updating author:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  const remove = async (id) => {
    loading.value = true
    error.value = null
    try {
      await axios.delete(`${API_BASE}/authors/${id}`)
      authors.value = authors.value.filter(a => a.id !== id)
      if (currentAuthor.value?.id === id) {
        currentAuthor.value = null
      }
    } catch (err) {
      error.value = err.message
      console.error('Error deleting author:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  const checkAuthorExists = async (id) => {
    try {
      await axios.get(`${API_BASE}/authors/${id}`)
      return true
    } catch (err) {
      if (err.response?.status === 404) {
        return false
      }
      throw err
    }
  }

  return {
    authors,
    currentAuthor,
    loading,
    error,
    fetchList,
    fetchById,
    create,
    update,
    remove,
    checkAuthorExists
  }
})

