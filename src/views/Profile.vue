<template>
  <div class="container">
    <div class="profile-page">
      <div class="profile-header">
        <h1 class="profile-title">My Profile</h1>
        <p class="profile-subtitle">Manage your account information and preferences</p>
      </div>

      <div class="profile-content">
        <!-- Personal Information Card -->
        <div class="profile-card">
          <div class="profile-section">
            <h2 class="section-title">Profile Picture</h2>
            <div class="avatar-section">
              <div class="avatar-wrapper">
                <img
                  v-if="formData.avatarUrl"
                  :src="formData.avatarUrl"
                  :alt="formData.name"
                  class="avatar-image"
                  @error="onImageError"
                />
                <div v-else class="avatar-placeholder">
                  <i class="fas fa-user"></i>
                </div>
                <div class="avatar-overlay">
                  <label for="avatar-input" class="avatar-upload-btn">
                    <i class="fas fa-camera"></i>
                    <span>Change Photo</span>
                  </label>
                  <input
                    id="avatar-input"
                    type="file"
                    accept="image/*"
                    class="avatar-input"
                    @change="handleAvatarChange"
                  />
                  <button
                    v-if="formData.avatarUrl"
                    class="avatar-remove-btn"
                    @click="removeAvatar"
                  >
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <form @submit.prevent="handleSubmitPersonalInfo" class="profile-form">
            <div class="form-section">
              <h2 class="section-title">Personal Information</h2>
              
              <div class="form-group">
                <label for="name" class="form-label">Full Name</label>
                <input
                  id="name"
                  v-model="formData.name"
                  type="text"
                  class="form-control"
                  :class="{ 'is-invalid': errors.name }"
                  placeholder="Enter your full name"
                  required
                />
                <div v-if="errors.name" class="error-message">{{ errors.name }}</div>
              </div>

              <div class="form-group">
                <label for="email" class="form-label">Email Address</label>
                <input
                  id="email"
                  v-model="formData.email"
                  type="email"
                  class="form-control"
                  :class="{ 'is-invalid': errors.email }"
                  placeholder="Enter your email address"
                  required
                />
                <div v-if="errors.email" class="error-message">{{ errors.email }}</div>
              </div>

              <div class="form-group">
                <label for="avatarUrl" class="form-label">Avatar URL (optional)</label>
                <input
                  id="avatarUrl"
                  v-model="formData.avatarUrl"
                  type="url"
                  class="form-control"
                  :class="{ 'is-invalid': errors.avatarUrl }"
                  placeholder="https://example.com/avatar.jpg"
                />
                <small class="form-text">Or upload an image using the button above</small>
                <div v-if="errors.avatarUrl" class="error-message">{{ errors.avatarUrl }}</div>
              </div>
            </div>

            <div v-if="personalInfoErrorMessage" class="alert alert-danger">{{ personalInfoErrorMessage }}</div>
            <div v-if="personalInfoSuccessMessage" class="alert alert-success">{{ personalInfoSuccessMessage }}</div>

            <div class="form-actions">
              <button
                type="submit"
                class="btn btn-primary btn-save"
                :disabled="isLoadingPersonalInfo"
              >
                <span v-if="isLoadingPersonalInfo" class="spinner"></span>
                <span v-else>
                  <i class="fas fa-save"></i>
                  Save Changes
                </span>
              </button>
              <router-link to="/" class="btn btn-outline-primary btn-cancel">
                Cancel
              </router-link>
            </div>
          </form>
        </div>

        <!-- Change Password Card -->
        <div class="profile-card">
          <form @submit.prevent="handleSubmitPassword" class="profile-form">
            <div class="form-section">
              <h2 class="section-title">Change Password</h2>
              
              <div class="form-group">
                <label for="currentPassword" class="form-label">Current Password</label>
                <div class="input-wrapper">
                  <input
                    id="currentPassword"
                    v-model="passwordData.currentPassword"
                    :type="showCurrentPassword ? 'text' : 'password'"
                    class="form-control form-control-password"
                    :class="{ 'is-invalid': passwordErrors.currentPassword }"
                    placeholder="Enter current password"
                  />
                  <button
                    type="button"
                    class="password-toggle"
                    @click="showCurrentPassword = !showCurrentPassword"
                    aria-label="Show/hide password"
                  >
                    <i :class="showCurrentPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
                  </button>
                </div>
                <div v-if="passwordErrors.currentPassword" class="error-message">{{ passwordErrors.currentPassword }}</div>
              </div>

              <div class="form-group">
                <label for="newPassword" class="form-label">New Password</label>
                <div class="input-wrapper">
                  <input
                    id="newPassword"
                    v-model="passwordData.newPassword"
                    :type="showNewPassword ? 'text' : 'password'"
                    class="form-control form-control-password"
                    :class="{ 'is-invalid': passwordErrors.newPassword }"
                    placeholder="Enter new password"
                  />
                  <button
                    type="button"
                    class="password-toggle"
                    @click="showNewPassword = !showNewPassword"
                    aria-label="Show/hide password"
                  >
                    <i :class="showNewPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
                  </button>
                </div>
                <div v-if="passwordErrors.newPassword" class="error-message">{{ passwordErrors.newPassword }}</div>
              </div>

              <div class="form-group">
                <label for="confirmPassword" class="form-label">Confirm New Password</label>
                <div class="input-wrapper">
                  <input
                    id="confirmPassword"
                    v-model="passwordData.confirmPassword"
                    :type="showConfirmPassword ? 'text' : 'password'"
                    class="form-control form-control-password"
                    :class="{ 'is-invalid': passwordErrors.confirmPassword }"
                    placeholder="Confirm new password"
                  />
                  <button
                    type="button"
                    class="password-toggle"
                    @click="showConfirmPassword = !showConfirmPassword"
                    aria-label="Show/hide password"
                  >
                    <i :class="showConfirmPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
                  </button>
                </div>
                <div v-if="passwordErrors.confirmPassword" class="error-message">{{ passwordErrors.confirmPassword }}</div>
              </div>
            </div>

            <div v-if="passwordErrorMessage" class="alert alert-danger">{{ passwordErrorMessage }}</div>
            <div v-if="passwordSuccessMessage" class="alert alert-success">{{ passwordSuccessMessage }}</div>

            <div class="form-actions">
              <button
                type="submit"
                class="btn btn-primary btn-save"
                :disabled="isLoadingPassword"
              >
                <span v-if="isLoadingPassword" class="spinner"></span>
                <span v-else>
                  <i class="fas fa-key"></i>
                  Change Password
                </span>
              </button>
              <button
                type="button"
                class="btn btn-outline-secondary btn-cancel"
                @click="resetPasswordForm"
              >
                Reset
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useToast } from '../composables/useToast'

const router = useRouter()
const authStore = useAuthStore()
const { success, error: showError } = useToast()

const formData = ref({
  name: '',
  email: '',
  avatarUrl: ''
})

const passwordData = ref({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const showCurrentPassword = ref(false)
const showNewPassword = ref(false)
const showConfirmPassword = ref(false)

const isLoadingPersonalInfo = ref(false)
const isLoadingPassword = ref(false)

const personalInfoErrorMessage = ref('')
const personalInfoSuccessMessage = ref('')
const passwordErrorMessage = ref('')
const passwordSuccessMessage = ref('')

const errors = ref({})
const passwordErrors = ref({})

const validatePersonalInfo = () => {
  errors.value = {}
  let isValid = true

  if (!formData.value.name.trim()) {
    errors.value.name = 'Name is required'
    isValid = false
  } else if (formData.value.name.trim().length < 2) {
    errors.value.name = 'Name must be at least 2 characters'
    isValid = false
  }

  if (!formData.value.email) {
    errors.value.email = 'Email is required'
    isValid = false
  } else if (!formData.value.email.includes('@')) {
    errors.value.email = 'Please enter a valid email address'
    isValid = false
  }

  return isValid
}

const validatePassword = () => {
  passwordErrors.value = {}
  let isValid = true

  if (!passwordData.value.currentPassword) {
    passwordErrors.value.currentPassword = 'Current password is required'
    isValid = false
  }

  if (!passwordData.value.newPassword) {
    passwordErrors.value.newPassword = 'New password is required'
    isValid = false
  } else if (passwordData.value.newPassword.length < 6) {
    passwordErrors.value.newPassword = 'New password must be at least 6 characters'
    isValid = false
  }

  if (!passwordData.value.confirmPassword) {
    passwordErrors.value.confirmPassword = 'Please confirm your new password'
    isValid = false
  } else if (passwordData.value.newPassword !== passwordData.value.confirmPassword) {
    passwordErrors.value.confirmPassword = 'Passwords do not match'
    isValid = false
  }

  return isValid
}

const handleAvatarChange = (event) => {
  const file = event.target.files[0]
  if (file) {
    // Create a URL for the selected image
    const reader = new FileReader()
    reader.onload = (e) => {
      formData.value.avatarUrl = e.target.result
    }
    reader.readAsDataURL(file)
  }
}

const removeAvatar = () => {
  formData.value.avatarUrl = ''
}

const onImageError = (event) => {
  event.target.style.display = 'none'
  formData.value.avatarUrl = ''
}

const handleSubmitPersonalInfo = async () => {
  personalInfoErrorMessage.value = ''
  personalInfoSuccessMessage.value = ''
  errors.value = {}

  if (!validatePersonalInfo()) {
    return
  }

  isLoadingPersonalInfo.value = true

  try {
    const userId = authStore.user?.id
    if (!userId) {
      personalInfoErrorMessage.value = 'User not found. Please log in again.'
      return
    }

    // Prepare update data (only personal info, no password)
    const updateData = {
      name: formData.value.name.trim(),
      email: formData.value.email.trim(),
      avatarUrl: formData.value.avatarUrl || null
    }

    const result = await authStore.updateUserProfile(userId, updateData)

    if (result.success) {
      personalInfoSuccessMessage.value = 'Personal information updated successfully!'
      success('Personal information updated successfully!')
      
      // Refresh user profile
      await loadUserProfile()
    } else {
      personalInfoErrorMessage.value = result.error || 'Failed to update profile'
      showError(result.error || 'Failed to update profile')
    }
  } catch (err) {
    personalInfoErrorMessage.value = 'An error occurred while updating profile'
    showError('An error occurred while updating profile')
  } finally {
    isLoadingPersonalInfo.value = false
  }
}

const handleSubmitPassword = async () => {
  passwordErrorMessage.value = ''
  passwordSuccessMessage.value = ''
  passwordErrors.value = {}

  if (!validatePassword()) {
    return
  }

  isLoadingPassword.value = true

  try {
    const userId = authStore.user?.id
    if (!userId) {
      passwordErrorMessage.value = 'User not found. Please log in again.'
      return
    }

    // First verify current password
    const currentUserResponse = await fetch(`http://localhost:3000/users/${userId}`)
    const currentUser = await currentUserResponse.json()
    
    if (currentUser.password !== passwordData.value.currentPassword) {
      passwordErrors.value.currentPassword = 'Current password is incorrect'
      isLoadingPassword.value = false
      return
    }

    // Prepare update data (only password)
    const updateData = {
      password: passwordData.value.newPassword
    }

    const result = await authStore.updateUserProfile(userId, updateData)

    if (result.success) {
      passwordSuccessMessage.value = 'Password changed successfully!'
      success('Password changed successfully!')
      
      // Clear password fields
      resetPasswordForm()
    } else {
      passwordErrorMessage.value = result.error || 'Failed to change password'
      showError(result.error || 'Failed to change password')
    }
  } catch (err) {
    passwordErrorMessage.value = 'An error occurred while changing password'
    showError('An error occurred while changing password')
  } finally {
    isLoadingPassword.value = false
  }
}

const resetPasswordForm = () => {
  passwordData.value = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  }
  passwordErrors.value = {}
  passwordErrorMessage.value = ''
  passwordSuccessMessage.value = ''
}

const loadUserProfile = async () => {
  try {
    const userId = authStore.user?.id
    if (!userId) {
      router.push('/user-login')
      return
    }

    const userData = await authStore.fetchUserProfile(userId)
    formData.value = {
      name: userData.name || '',
      email: userData.email || '',
      avatarUrl: userData.avatarUrl || ''
    }
  } catch (err) {
    personalInfoErrorMessage.value = err.message || 'Failed to load profile'
    showError(err.message || 'Failed to load profile')
  }
}

onMounted(async () => {
  authStore.checkAuth()
  if (!authStore.isAuthenticated || !authStore.isUser()) {
    router.push('/user-login')
    return
  }
  await loadUserProfile()
})
</script>

<style scoped>
.profile-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.profile-header {
  text-align: center;
  margin-bottom: 3rem;
}

.profile-title {
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 0.75rem;
  letter-spacing: -0.02em;
}

.profile-subtitle {
  font-size: 1.125rem;
  color: #64748b;
  margin: 0;
}

.profile-content {
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.profile-card {
  background: #ffffff;
  border-radius: 1.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  border: 1px solid #e2e8f0;
  padding: 3rem 2rem;
  animation: fadeInUp 0.6s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.profile-section {
  margin-bottom: 3rem;
}

.profile-section:last-child {
  margin-bottom: 0;
}

.section-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 1.5rem;
  padding-bottom: 0.75rem;
  border-bottom: 2px solid #e2e8f0;
}

.avatar-section {
  display: flex;
  justify-content: center;
  margin-bottom: 2rem;
}

.avatar-wrapper {
  position: relative;
  width: 150px;
  height: 150px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid #e2e8f0;
  transition: all 0.3s ease;
}

.avatar-wrapper:hover {
  border-color: #6366f1;
  transform: scale(1.05);
}

.avatar-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-size: 4rem;
}

.avatar-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 0.5rem;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.avatar-wrapper:hover .avatar-overlay {
  opacity: 1;
}

.avatar-input {
  display: none;
}

.avatar-upload-btn {
  background: #6366f1;
  color: #ffffff;
  border: none;
  border-radius: 0.5rem;
  padding: 0.5rem 1rem;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.2s;
}

.avatar-upload-btn:hover {
  background: #4f46e5;
  transform: translateY(-2px);
}

.avatar-remove-btn {
  background: #ef4444;
  color: #ffffff;
  border: none;
  border-radius: 0.5rem;
  padding: 0.5rem;
  cursor: pointer;
  font-size: 0.875rem;
  transition: all 0.2s;
}

.avatar-remove-btn:hover {
  background: #dc2626;
  transform: translateY(-2px);
}

.profile-form {
  margin-top: 2rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-label {
  display: block;
  font-weight: 600;
  color: #334155;
  margin-bottom: 0.5rem;
  font-size: 0.9375rem;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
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
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.form-control-password {
  padding-right: 3rem;
}

.form-control::placeholder {
  color: #94a3b8;
}

.form-control:focus {
  outline: none;
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  transform: translateY(-1px);
}

.form-control.is-invalid {
  border-color: #ef4444;
}

.password-toggle {
  position: absolute;
  right: 1rem;
  background: none;
  border: none;
  color: #94a3b8;
  cursor: pointer;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s;
  z-index: 1;
}

.password-toggle:hover {
  color: #6366f1;
}

.form-text {
  display: block;
  margin-top: 0.5rem;
  font-size: 0.875rem;
  color: #64748b;
}

.error-message {
  color: #ef4444;
  font-size: 0.875rem;
  margin-top: 0.5rem;
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-10px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.alert {
  padding: 1rem;
  border-radius: 0.75rem;
  margin-bottom: 1.5rem;
  animation: slideIn 0.3s ease-out;
}

.alert-danger {
  background: #fef2f2;
  color: #991b1b;
  border: 1px solid #fecaca;
}

.alert-success {
  background: #f0fdf4;
  color: #166534;
  border: 1px solid #bbf7d0;
}

.form-actions {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 2px solid #e2e8f0;
}

.btn-save {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  font-size: 1.125rem;
  font-weight: 700;
}

.btn-save:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.btn-cancel {
  padding: 1rem 2rem;
  font-size: 1.125rem;
  font-weight: 600;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.spinner {
  display: inline-block;
  width: 1rem;
  height: 1rem;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 640px) {
  .profile-page {
    padding: 1.5rem 1rem;
  }

  .profile-card {
    padding: 2rem 1.5rem;
  }

  .avatar-wrapper {
    width: 120px;
    height: 120px;
  }

  .form-actions {
    flex-direction: column;
  }

  .btn-save,
  .btn-cancel {
    width: 100%;
  }
}
</style>

