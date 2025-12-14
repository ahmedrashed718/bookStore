import { ref, computed, watch } from 'vue'
import { useBooksStore } from '../stores/books'
import { useAuthorsStore } from '../stores/authors'

export const useBookValidation = (initialData = {}) => {
  const booksStore = useBooksStore()
  const authorsStore = useAuthorsStore()

  const formData = ref({
    title: initialData.title || '',
    authorId: initialData.authorId || '',
    year: initialData.year || new Date().getFullYear(),
    tags: initialData.tags || [],
    coverUrl: initialData.coverUrl || '',
    description: initialData.description || ''
  })

  const errors = ref({})
  const currentYear = new Date().getFullYear()
  const tagInput = ref('')

  const validateTitle = () => {
    const title = formData.value.title.trim()
    if (!title) {
      errors.value.title = 'Title is required'
      return false
    }
    if (title.length < 3 || title.length > 100) {
      errors.value.title = 'Title must be between 3 and 100 characters'
      return false
    }
    delete errors.value.title
    return true
  }

  const validateAuthorId = async () => {
    const authorId = formData.value.authorId
    if (!authorId) {
      errors.value.authorId = 'Author is required'
      return false
    }
    try {
      const exists = await authorsStore.checkAuthorExists(parseInt(authorId))
      if (!exists) {
        errors.value.authorId = 'Author does not exist'
        return false
      }
      delete errors.value.authorId
      return true
    } catch (err) {
      errors.value.authorId = 'Error validating author'
      return false
    }
  }

  const validateYear = () => {
    const year = parseInt(formData.value.year)
    if (isNaN(year) || year < 1800 || year > currentYear) {
      errors.value.year = `Year must be between 1800 and ${currentYear} (inclusive)`
      return false
    }
    delete errors.value.year
    return true
  }

  const validateTags = () => {
    const tags = formData.value.tags
    if (tags.length > 8) {
      errors.value.tags = 'Maximum 8 tags allowed'
      return false
    }
    for (const tag of tags) {
      if (tag.length < 2 || tag.length > 20) {
        errors.value.tags = 'Each tag must be between 2 and 20 characters'
        return false
      }
    }
    delete errors.value.tags
    return true
  }

  const validateCoverUrl = () => {
    const url = formData.value.coverUrl.trim()
    if (url && !isValidUrl(url)) {
      errors.value.coverUrl = 'Please enter a valid URL'
      return false
    }
    delete errors.value.coverUrl
    return true
  }

  const validateDescription = () => {
    const desc = formData.value.description
    if (desc && desc.length > 2000) {
      errors.value.description = 'Description must be 2000 characters or less'
      return false
    }
    delete errors.value.description
    return true
  }

  const isValidUrl = (string) => {
    try {
      new URL(string)
      return true
    } catch (_) {
      return false
    }
  }

  const validateAll = async () => {
    const results = await Promise.all([
      validateTitle(),
      validateAuthorId(),
      validateYear(),
      validateTags(),
      validateCoverUrl(),
      validateDescription()
    ])
    return results.every(r => r)
  }

  const checkDuplicateTitle = async (excludeId = null) => {
    if (!formData.value.title || !formData.value.authorId) return false
    const isDuplicate = await booksStore.checkDuplicateTitle(
      formData.value.title,
      formData.value.authorId,
      excludeId
    )
    if (isDuplicate) {
      errors.value.title = 'A book with this title by this author already exists'
      return true
    }
    return false
  }

  const addTag = () => {
    const tag = tagInput.value.trim().toLowerCase()
    if (!tag) return
    if (formData.value.tags.length >= 8) {
      errors.value.tags = 'Maximum 8 tags allowed'
      return
    }
    if (tag.length < 2 || tag.length > 20) {
      errors.value.tags = 'Each tag must be between 2 and 20 characters'
      return
    }
    if (formData.value.tags.includes(tag)) {
      return
    }
    formData.value.tags.push(tag)
    tagInput.value = ''
    validateTags()
  }

  const removeTag = (index) => {
    formData.value.tags.splice(index, 1)
    validateTags()
  }

  const isValid = computed(() => {
    // Check if there are any errors
    if (Object.keys(errors.value).length > 0) {
      return false
    }
    
    // Check required fields are filled
    const titleValid = formData.value.title.trim().length >= 3 && formData.value.title.trim().length <= 100
    const authorIdValid = !!formData.value.authorId && !errors.value.authorId
    const yearValid = formData.value.year >= 1800 && formData.value.year <= currentYear
    
    // Check tags (0-8 tags, each 2-20 chars)
    const tagsValid = formData.value.tags.length <= 8 && 
                      formData.value.tags.every(tag => tag.length >= 2 && tag.length <= 20)
    
    // Description is optional but must be ≤ 2000 if provided
    const descValid = !formData.value.description || formData.value.description.length <= 2000
    
    // CoverUrl is optional but must be valid URL if provided
    const coverUrlValid = !formData.value.coverUrl || isValidUrl(formData.value.coverUrl.trim())
    
    return titleValid && authorIdValid && yearValid && tagsValid && descValid && coverUrlValid
  })

  // Auto-validate authorId when it changes (debounced to avoid too many API calls)
  let authorIdValidationTimeout = null
  watch(() => formData.value.authorId, async (newAuthorId) => {
    // Clear previous timeout
    if (authorIdValidationTimeout) {
      clearTimeout(authorIdValidationTimeout)
    }
    
    // Debounce validation to avoid too many API calls
    authorIdValidationTimeout = setTimeout(async () => {
      if (newAuthorId) {
        await validateAuthorId()
      } else {
        errors.value.authorId = 'Author is required'
      }
    }, 300)
  })

  return {
    formData,
    errors,
    tagInput,
    validateTitle,
    validateAuthorId,
    validateYear,
    validateTags,
    validateCoverUrl,
    validateDescription,
    validateAll,
    checkDuplicateTitle,
    addTag,
    removeTag,
    isValid
  }
}

