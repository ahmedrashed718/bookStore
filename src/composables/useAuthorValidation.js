import { ref, computed } from 'vue'

export const useAuthorValidation = (initialData = {}) => {
  const formData = ref({
    name: initialData.name || '',
    bio: initialData.bio || '',
    avatarUrl: initialData.avatarUrl || ''
  })

  const errors = ref({})

  const validateName = () => {
    const name = formData.value.name.trim()
    if (!name) {
      errors.value.name = 'Name is required'
      return false
    }
    if (name.length < 2 || name.length > 60) {
      errors.value.name = 'Name must be between 2 and 60 characters'
      return false
    }
    delete errors.value.name
    return true
  }

  const validateBio = () => {
    const bio = formData.value.bio
    if (bio && bio.length > 800) {
      errors.value.bio = 'Bio must be 800 characters or less'
      return false
    }
    delete errors.value.bio
    return true
  }

  const validateAvatarUrl = () => {
    const url = formData.value.avatarUrl.trim()
    if (url && !isValidUrl(url)) {
      errors.value.avatarUrl = 'Please enter a valid URL'
      return false
    }
    delete errors.value.avatarUrl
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

  const validateAll = () => {
    const results = [
      validateName(),
      validateBio(),
      validateAvatarUrl()
    ]
    return results.every(r => r)
  }

  const isValid = computed(() => {
    // Check if there are any errors
    if (Object.keys(errors.value).length > 0) {
      return false
    }
    
    // Check required fields are filled and valid
    const nameValid = formData.value.name.trim().length >= 2 && formData.value.name.trim().length <= 60
    
    // Bio is optional but must be ≤ 800 if provided
    const bioValid = !formData.value.bio || formData.value.bio.length <= 800
    
    // AvatarUrl is optional but must be valid URL if provided
    const avatarUrlValid = !formData.value.avatarUrl || isValidUrl(formData.value.avatarUrl.trim())
    
    return nameValid && bioValid && avatarUrlValid
  })

  return {
    formData,
    errors,
    validateName,
    validateBio,
    validateAvatarUrl,
    validateAll,
    isValid
  }
}

