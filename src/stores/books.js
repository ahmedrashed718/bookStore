import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

const API_BASE = 'http://localhost:3000'

export const useBooksStore = defineStore('books', () => {
  const books = ref([])
  const currentBook = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const fetchList = async (searchTerm = '', authorId = null) => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.get(`${API_BASE}/books`)
      let filtered = response.data

      if (searchTerm) {
        filtered = filtered.filter(book =>
          book.title.toLowerCase().includes(searchTerm.toLowerCase())
        )
      }

      if (authorId) {
        filtered = filtered.filter(book => book.authorId === parseInt(authorId))
      }

      books.value = filtered
    } catch (err) {
      if (err.code === 'ECONNREFUSED' || err.message.includes('Network Error')) {
        error.value = 'Network Error: Unable to connect to the server. Please make sure JSON Server is running on port 3000.'
      } else if (err.response) {
        error.value = `Error: ${err.response.status} ${err.response.statusText}`
      } else {
        error.value = err.message || 'An error occurred while fetching books'
      }
      console.error('Error fetching books:', err)
    } finally {
      loading.value = false
    }
  }

  const fetchById = async (id) => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.get(`${API_BASE}/books/${id}`)
      currentBook.value = response.data
      return response.data
    } catch (err) {
      error.value = err.message
      console.error('Error fetching book:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  const create = async (bookData) => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.post(`${API_BASE}/books`, {
        ...bookData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      })
      books.value.push(response.data)
      return response.data
    } catch (err) {
      error.value = err.message
      console.error('Error creating book:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  const update = async (id, bookData) => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.put(`${API_BASE}/books/${id}`, {
        ...bookData,
        updatedAt: new Date().toISOString()
      })
      const index = books.value.findIndex(b => b.id === id)
      if (index !== -1) {
        books.value[index] = response.data
      }
      if (currentBook.value?.id === id) {
        currentBook.value = response.data
      }
      return response.data
    } catch (err) {
      error.value = err.message
      console.error('Error updating book:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  const remove = async (id) => {
    loading.value = true
    error.value = null
    try {
      await axios.delete(`${API_BASE}/books/${id}`)
      books.value = books.value.filter(b => b.id !== id)
      if (currentBook.value?.id === id) {
        currentBook.value = null
      }
    } catch (err) {
      error.value = err.message
      console.error('Error deleting book:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  const checkDuplicateTitle = async (title, authorId, excludeId = null) => {
    try {
      const response = await axios.get(`${API_BASE}/books`)
      const duplicate = response.data.find(
        book =>
          book.title.toLowerCase() === title.toLowerCase() &&
          book.authorId === parseInt(authorId) &&
          book.id !== excludeId
      )
      return !!duplicate
    } catch (err) {
      console.error('Error checking duplicate title:', err)
      return false
    }
  }

  return {
    books,
    currentBook,
    loading,
    error,
    fetchList,
    fetchById,
    create,
    update,
    remove,
    checkDuplicateTitle
  }
})

