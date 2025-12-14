<template>
  <div class="admin-form-page">
    <div class="form-header">
      <div class="header-content">
        <h1 class="form-title">Edit Author</h1>
        <p class="form-subtitle">Update the author information</p>
      </div>
      <router-link to="/admin/authors" class="btn btn-outline-secondary">
        <i class="fas fa-arrow-left"></i> Back to Authors
      </router-link>
    </div>

    <div class="form-container">
      <LoadingSpinner v-if="loading" />

      <form v-else @submit.prevent="handleSubmit" class="admin-form">
        <div class="form-section">
          <h3 class="section-title">Basic Information</h3>
          
          <div class="form-group">
            <label for="name" class="form-label">
              Name <span class="required">*</span>
            </label>
            <input
              id="name"
              v-model="formData.name"
              type="text"
              class="form-control"
              :class="{ 'is-invalid': errors.name, 'is-valid': !errors.name && formData.name }"
              placeholder="Enter author name"
              @blur="validateName"
              @input="validateName"
            />
            <div v-if="errors.name" class="invalid-feedback">
              {{ errors.name }}
            </div>
          </div>
        </div>

        <div class="form-section">
          <h3 class="section-title">Biography</h3>
          <div class="form-group">
            <label for="bio" class="form-label">Biography (max 800 chars)</label>
            <textarea
              id="bio"
              v-model="formData.bio"
              class="form-control"
              :class="{ 'is-invalid': errors.bio, 'is-valid': !errors.bio && formData.bio }"
              rows="6"
              placeholder="Enter author biography"
              @blur="validateBio"
              @input="validateBio"
            ></textarea>
            <div class="form-help">
              {{ formData.bio.length }}/800 characters
            </div>
            <div v-if="errors.bio" class="invalid-feedback">
              {{ errors.bio }}
            </div>
          </div>
        </div>

        <div class="form-section">
          <h3 class="section-title">Avatar</h3>
          <div class="form-group">
            <label class="form-label">Avatar Image</label>
            <div class="image-upload-options">
              <div class="upload-option">
                <label for="avatarFile" class="file-upload-label file-upload-label-success">
                  <i class="fas fa-upload"></i>
                  <span>Upload from Computer</span>
                  <input
                    id="avatarFile"
                    type="file"
                    accept="image/*"
                    class="file-input"
                    @change="handleFileUpload"
                  />
                </label>
              </div>
              <div class="upload-divider">
                <span>OR</span>
              </div>
              <div class="upload-option">
                <label for="avatarUrl" class="form-label-small">Enter Image URL</label>
                <input
                  id="avatarUrl"
                  v-model="formData.avatarUrl"
                  type="url"
                  class="form-control"
                  :class="{ 'is-invalid': errors.avatarUrl, 'is-valid': !errors.avatarUrl && formData.avatarUrl }"
                  placeholder="https://example.com/avatar.jpg"
                  @blur="validateAvatarUrl"
                  @input="handleUrlInput"
                />
              </div>
            </div>
            <div v-if="errors.avatarUrl" class="invalid-feedback">
              {{ errors.avatarUrl }}
            </div>
            <div v-if="imagePreview" class="image-preview avatar-preview">
              <img :src="imagePreview" alt="Avatar preview" />
              <button
                type="button"
                class="remove-image-btn"
                @click="removeImage"
                title="Remove image"
              >
                <i class="fas fa-times"></i>
              </button>
            </div>
          </div>
        </div>

        <div class="form-actions">
          <button
            type="submit"
            class="btn btn-success btn-submit"
            :disabled="!isValid || submitting"
          >
            <span v-if="submitting" class="spinner-small"></span>
            <span v-else>Update Author</span>
          </button>
          <router-link to="/admin/authors" class="btn btn-outline-secondary">
            Cancel
          </router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthorsStore } from '../../stores/authors'
import { useAuthorValidation } from '../../composables/useAuthorValidation'
import { useToast } from '../../composables/useToast'
import LoadingSpinner from '../../components/LoadingSpinner.vue'

const route = useRoute()
const router = useRouter()
const authorsStore = useAuthorsStore()
const { success, error } = useToast()
const submitting = ref(false)
const loading = ref(true)
const imagePreview = ref(null)
const uploadedFile = ref(null)

const {
  formData,
  errors,
  validateName,
  validateBio,
  validateAvatarUrl,
  validateAll,
  isValid
} = useAuthorValidation()

const loadAuthor = async () => {
  loading.value = true
  try {
    const authorId = parseInt(route.params.id)
    const author = await authorsStore.fetchById(authorId)
    if (author) {
      formData.value = {
        name: author.name,
        bio: author.bio || '',
        avatarUrl: author.avatarUrl || ''
      }
      if (author.avatarUrl) {
        imagePreview.value = author.avatarUrl
      }
      
      // Validate loaded data
      validateName()
      validateBio()
      validateAvatarUrl()
    }
  } catch (err) {
    error('Failed to load author')
    router.push('/admin/authors')
  } finally {
    loading.value = false
  }
}

const handleFileUpload = (event) => {
  const file = event.target.files[0]
  if (!file) return

  // Validate file type
  if (!file.type.startsWith('image/')) {
    error('Please select a valid image file')
    return
  }

  // Validate file size (max 5MB)
  if (file.size > 5 * 1024 * 1024) {
    error('Image size should be less than 5MB')
    return
  }

  uploadedFile.value = file

  // Create preview
  const reader = new FileReader()
  reader.onload = (e) => {
    imagePreview.value = e.target.result
    formData.value.avatarUrl = e.target.result // Set as base64
  }
  reader.readAsDataURL(file)
}

const handleUrlInput = () => {
  validateAvatarUrl()
  if (formData.value.avatarUrl && !formData.value.avatarUrl.startsWith('data:')) {
    imagePreview.value = formData.value.avatarUrl
    uploadedFile.value = null
  }
}

const removeImage = () => {
  imagePreview.value = null
  formData.value.avatarUrl = ''
  uploadedFile.value = null
  const fileInput = document.getElementById('avatarFile')
  if (fileInput) {
    fileInput.value = ''
  }
}

const handleSubmit = async () => {
  const isValidForm = validateAll()
  if (!isValidForm) {
    return
  }

  submitting.value = true
  try {
    const authorId = parseInt(route.params.id)
    await authorsStore.update(authorId, formData.value)
    success('Author updated successfully')
    router.push('/admin/authors')
  } catch (err) {
    error('Failed to update author')
  } finally {
    submitting.value = false
  }
}

onMounted(() => {
  loadAuthor()
})
</script>

<style scoped>
.admin-form-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.form-header {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 2px solid #e2e8f0;
}

@media (min-width: 768px) {
  .form-header {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-end;
  }
}

.header-content {
  flex: 1;
}

.form-title {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 0.5rem;
  letter-spacing: -0.02em;
}

.form-subtitle {
  font-size: 1rem;
  color: #64748b;
  margin: 0;
}

.form-container {
  background: #ffffff;
  border-radius: 1rem;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
  padding: 2.5rem;
  min-height: 400px;
}

@media (max-width: 768px) {
  .form-container {
    padding: 1.5rem;
  }
}

.admin-form {
  max-width: 100%;
}

.form-section {
  margin-bottom: 2.5rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid #e2e8f0;
}

.form-section:last-of-type {
  border-bottom: none;
  margin-bottom: 0;
}

.section-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 1.5rem;
  padding-bottom: 0.75rem;
  border-bottom: 2px solid #e2e8f0;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group:last-child {
  margin-bottom: 0;
}

.form-label {
  display: block;
  font-weight: 600;
  color: #0f172a;
  margin-bottom: 0.5rem;
  font-size: 0.9375rem;
}

.required {
  color: #ef4444;
}

.form-control {
  width: 100%;
  padding: 0.875rem 1rem;
  font-size: 1rem;
  line-height: 1.5;
  color: #0f172a;
  background: #ffffff;
  border: 2px solid #e2e8f0;
  border-radius: 0.75rem;
  transition: all 0.2s;
}

.form-control:focus {
  outline: none;
  border-color: #10b981;
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
}

.form-control.is-invalid {
  border-color: #ef4444;
}

.form-control.is-invalid:focus {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.form-control.is-valid {
  border-color: #10b981;
}

.form-control.is-valid:focus {
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
}

.image-upload-options {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.file-upload-label {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 1rem;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  color: #ffffff;
  border-radius: 0.75rem;
  cursor: pointer;
  transition: all 0.3s;
  font-weight: 600;
  border: 2px dashed transparent;
}

.file-upload-label-success {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
}

.file-upload-label:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(99, 102, 241, 0.3);
}

.file-upload-label-success:hover {
  box-shadow: 0 10px 20px rgba(16, 185, 129, 0.3);
}

.file-upload-label i {
  font-size: 1.25rem;
}

.file-input {
  display: none;
}

.upload-divider {
  text-align: center;
  position: relative;
  margin: 0.5rem 0;
}

.upload-divider::before,
.upload-divider::after {
  content: '';
  position: absolute;
  top: 50%;
  width: 45%;
  height: 1px;
  background: #e2e8f0;
}

.upload-divider::before {
  left: 0;
}

.upload-divider::after {
  right: 0;
}

.upload-divider span {
  background: #ffffff;
  padding: 0 1rem;
  color: #64748b;
  font-size: 0.875rem;
  font-weight: 600;
  position: relative;
  z-index: 1;
}

.form-label-small {
  display: block;
  font-weight: 600;
  color: #0f172a;
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
}

.image-preview {
  margin-top: 1rem;
  width: 200px;
  aspect-ratio: 2 / 3;
  border-radius: 0.75rem;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  border: 2px solid #e2e8f0;
  position: relative;
}

.avatar-preview {
  width: 150px;
  aspect-ratio: 1 / 1;
  border-radius: 50%;
  border: 4px solid #e2e8f0;
}

.image-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.remove-image-btn {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(239, 68, 68, 0.9);
  color: #ffffff;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.remove-image-btn:hover {
  background: #ef4444;
  transform: scale(1.1);
}

.form-help {
  margin-top: 0.5rem;
  font-size: 0.875rem;
  color: #64748b;
}

.invalid-feedback {
  display: block;
  margin-top: 0.5rem;
  font-size: 0.875rem;
  color: #ef4444;
}

.form-actions {
  display: flex;
  gap: 1rem;
  margin-top: 2.5rem;
  padding-top: 2rem;
  border-top: 2px solid #e2e8f0;
}

.btn-submit {
  min-width: 150px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.spinner-small {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@media (max-width: 640px) {
  .form-actions {
    flex-direction: column;
  }
  
  .btn-submit {
    width: 100%;
  }
}
</style>
