<template>
  <div class="admin-form-page">
    <div class="form-header">
      <div class="header-content">
        <h1 class="form-title">Edit Book</h1>
        <p class="form-subtitle">Update the book information</p>
      </div>
      <router-link to="/admin/books" class="btn btn-outline-secondary">
        <i class="fas fa-arrow-left"></i> Back to Books
      </router-link>
    </div>

    <div class="form-container">
      <LoadingSpinner v-if="loading" />

      <form v-else @submit.prevent="handleSubmit" class="admin-form">
        <div class="form-section">
          <h3 class="section-title">Basic Information</h3>
          
          <div class="form-group">
            <label for="title" class="form-label">
              Title <span class="required">*</span>
            </label>
            <input
              id="title"
              v-model="formData.title"
              type="text"
              class="form-control"
              :class="{ 'is-invalid': errors.title, 'is-valid': !errors.title && formData.title }"
              placeholder="Enter book title"
              @blur="validateTitle"
              @input="validateTitle"
            />
            <div v-if="errors.title" class="invalid-feedback">
              {{ errors.title }}
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="authorId" class="form-label">
                Author <span class="required">*</span>
              </label>
              <select
                id="authorId"
                v-model="formData.authorId"
                class="form-control"
                :class="{ 'is-invalid': errors.authorId, 'is-valid': !errors.authorId && formData.authorId }"
                @change="validateAuthorId"
                @blur="validateAuthorId"
              >
                <option value="">Select an author</option>
                <option
                  v-for="author in authorsStore.authors"
                  :key="author.id"
                  :value="author.id"
                >
                  {{ author.name }}
                </option>
              </select>
              <div v-if="errors.authorId" class="invalid-feedback">
                {{ errors.authorId }}
              </div>
            </div>

            <div class="form-group">
              <label for="year" class="form-label">
                Year <span class="required">*</span>
              </label>
              <input
                id="year"
                v-model.number="formData.year"
                type="number"
                class="form-control"
                :class="{ 'is-invalid': errors.year, 'is-valid': !errors.year && formData.year }"
                placeholder="e.g. 2024"
                min="1800"
                :max="new Date().getFullYear()"
                @blur="validateYear"
                @input="validateYear"
              />
              <div v-if="errors.year" class="invalid-feedback">
                {{ errors.year }}
              </div>
            </div>
          </div>
        </div>

        <div class="form-section">
          <h3 class="section-title">Tags</h3>
          <div class="form-group">
            <label for="tags" class="form-label">Tags (0-8 tags, each 2-20 chars)</label>
            <div class="tag-input-group">
              <input
                id="tags"
                v-model="tagInput"
                type="text"
                class="form-control"
                placeholder="Enter a tag and press Add or Enter"
                @keyup.enter.prevent="addTag"
              />
              <button
                type="button"
                class="btn btn-outline-primary"
                @click="addTag"
                :disabled="!tagInput.trim()"
              >
                Add Tag
              </button>
            </div>
            <div v-if="formData.tags.length > 0" class="tags-display">
              <span
                v-for="(tag, index) in formData.tags"
                :key="index"
                class="tag-item"
              >
                {{ tag }}
                <button
                  type="button"
                  class="tag-remove"
                  @click="removeTag(index)"
                  aria-label="Remove tag"
                >
                  ×
                </button>
              </span>
            </div>
            <div v-if="errors.tags" class="invalid-feedback d-block">
              {{ errors.tags }}
            </div>
          </div>
        </div>

        <div class="form-section">
          <h3 class="section-title">Media</h3>
          <div class="form-group">
            <label class="form-label">Cover Image</label>
            <div class="image-upload-options">
              <div class="upload-option">
                <label for="coverFile" class="file-upload-label">
                  <i class="fas fa-upload"></i>
                  <span>Upload from Computer</span>
                  <input
                    id="coverFile"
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
                <label for="coverUrl" class="form-label-small">Enter Image URL</label>
                <input
                  id="coverUrl"
                  v-model="formData.coverUrl"
                  type="url"
                  class="form-control"
                  :class="{ 'is-invalid': errors.coverUrl, 'is-valid': !errors.coverUrl && formData.coverUrl }"
                  placeholder="https://example.com/cover.jpg"
                  @blur="validateCoverUrl"
                  @input="handleUrlInput"
                />
              </div>
            </div>
            <div v-if="errors.coverUrl" class="invalid-feedback">
              {{ errors.coverUrl }}
            </div>
            <div v-if="imagePreview" class="image-preview">
              <img :src="imagePreview" alt="Cover preview" />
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

        <div class="form-section">
          <h3 class="section-title">Description</h3>
          <div class="form-group">
            <label for="description" class="form-label">Description (max 2000 chars)</label>
            <textarea
              id="description"
              v-model="formData.description"
              class="form-control"
              :class="{ 'is-invalid': errors.description, 'is-valid': !errors.description && formData.description }"
              rows="6"
              placeholder="Enter book description"
              @blur="validateDescription"
              @input="validateDescription"
            ></textarea>
            <div class="form-help">
              {{ formData.description.length }}/2000 characters
            </div>
            <div v-if="errors.description" class="invalid-feedback">
              {{ errors.description }}
            </div>
          </div>
        </div>

        <div class="form-actions">
          <button
            type="submit"
            class="btn btn-primary btn-submit"
            :disabled="!isValid || submitting"
          >
            <span v-if="submitting" class="spinner-small"></span>
            <span v-else>Update Book</span>
          </button>
          <router-link to="/admin/books" class="btn btn-outline-secondary">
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
import { useBooksStore } from '../../stores/books'
import { useAuthorsStore } from '../../stores/authors'
import { useBookValidation } from '../../composables/useBookValidation'
import { useToast } from '../../composables/useToast'
import LoadingSpinner from '../../components/LoadingSpinner.vue'

const route = useRoute()
const router = useRouter()
const booksStore = useBooksStore()
const authorsStore = useAuthorsStore()
const { success, error } = useToast()
const submitting = ref(false)
const loading = ref(true)
const imagePreview = ref(null)
const uploadedFile = ref(null)

const {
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
} = useBookValidation()

const loadBook = async () => {
  loading.value = true
  try {
    const bookId = parseInt(route.params.id)
    const book = await booksStore.fetchById(bookId)
    if (book) {
      formData.value = {
        title: book.title,
        authorId: book.authorId,
        year: book.year,
        tags: [...(book.tags || [])],
        coverUrl: book.coverUrl || '',
        description: book.description || ''
      }
      if (book.coverUrl) {
        imagePreview.value = book.coverUrl
      }
      
      // Validate loaded data
      await Promise.all([
        validateTitle(),
        validateAuthorId(),
        validateYear(),
        validateTags(),
        validateCoverUrl(),
        validateDescription()
      ])
    }
  } catch (err) {
    error('Failed to load book')
    router.push('/admin/books')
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
    formData.value.coverUrl = e.target.result // Set as base64
  }
  reader.readAsDataURL(file)
}

const handleUrlInput = () => {
  validateCoverUrl()
  if (formData.value.coverUrl && !formData.value.coverUrl.startsWith('data:')) {
    imagePreview.value = formData.value.coverUrl
    uploadedFile.value = null
  }
}

const removeImage = () => {
  imagePreview.value = null
  formData.value.coverUrl = ''
  uploadedFile.value = null
  const fileInput = document.getElementById('coverFile')
  if (fileInput) {
    fileInput.value = ''
  }
}

const handleSubmit = async () => {
  const isValidForm = await validateAll()
  if (!isValidForm) {
    return
  }

  const bookId = parseInt(route.params.id)
  const hasDuplicate = await checkDuplicateTitle(bookId)
  if (hasDuplicate) {
    return
  }

  submitting.value = true
  try {
    await booksStore.update(bookId, {
      ...formData.value,
      authorId: parseInt(formData.value.authorId),
      year: parseInt(formData.value.year)
    })
    success('Book updated successfully')
    router.push('/admin/books')
  } catch (err) {
    error('Failed to update book')
  } finally {
    submitting.value = false
  }
}

onMounted(async () => {
  await Promise.all([
    authorsStore.fetchList(),
    loadBook()
  ])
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
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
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

.form-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 640px) {
  .form-row {
    grid-template-columns: 2fr 1fr;
  }
}

.tag-input-group {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.tag-input-group .form-control {
  flex: 1;
}

.tags-display {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag-item {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.875rem;
  background: linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%);
  color: #6366f1;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  border: 1px solid #c7d2fe;
}

.tag-remove {
  background: none;
  border: none;
  color: #6366f1;
  font-size: 1.25rem;
  line-height: 1;
  cursor: pointer;
  padding: 0;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s;
}

.tag-remove:hover {
  background: #6366f1;
  color: #ffffff;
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

.file-upload-label:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(99, 102, 241, 0.3);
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
