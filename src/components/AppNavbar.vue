<template>
  <nav class="navbar navbar-expand-lg navbar-custom" :class="{ scrolled: isScrolled }">
    <div class="navbar-container">
      <router-link class="navbar-brand" to="/">
        <div class="logo-wrapper">
          <svg class="logo-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 19.5C4 18.6716 4.67157 18 5.5 18H18.5C19.3284 18 20 18.6716 20 19.5C20 20.3284 19.3284 21 18.5 21H5.5C4.67157 21 4 20.3284 4 19.5Z" fill="currentColor"/>
            <path d="M4 5.5C4 4.67157 4.67157 4 5.5 4H18.5C19.3284 4 20 4.67157 20 5.5C20 6.32843 19.3284 7 18.5 7H5.5C4.67157 7 4 6.32843 4 5.5Z" fill="currentColor"/>
            <path d="M5.5 10C4.67157 10 4 10.6716 4 11.5C4 12.3284 4.67157 13 5.5 13H13.5C14.3284 13 15 12.3284 15 11.5C15 10.6716 14.3284 10 13.5 10H5.5Z" fill="currentColor"/>
            <path d="M18.5 10C17.6716 10 17 10.6716 17 11.5C17 12.3284 17.6716 13 18.5 13C19.3284 13 20 12.3284 20 11.5C20 10.6716 19.3284 10 18.5 10Z" fill="currentColor"/>
          </svg>
        </div>
        <span class="logo-text">BookStore</span>
      </router-link>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav">
          <li class="nav-item">
            <router-link class="nav-link" to="/">Home</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/about">About</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/books">Books</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/authors">Authors</router-link>
          </li>
          <template v-if="!authStore.isAuthenticated">
            <li class="nav-item">
              <router-link class="nav-link" to="/user-login">Login</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link btn-signup-link" to="/signup">Sign Up</router-link>
            </li>
          </template>
          <template v-else-if="authStore.isAdmin()">
            <li class="nav-item">
              <router-link class="nav-link admin-link" to="/admin">
                Admin
              </router-link>
            </li>
            <li class="nav-item">
              <button class="nav-link logout-link" @click="handleLogout">
                <i class="fas fa-sign-out-alt"></i>
                Logout
              </button>
            </li>
          </template>
          <template v-else>
            <li class="nav-item">
              <router-link class="nav-link profile-link" to="/profile">
                <div class="user-avatar-wrapper">
                  <img
                    v-if="authStore.user?.avatarUrl && !avatarError"
                    :src="authStore.user.avatarUrl"
                    :alt="authStore.user?.name"
                    class="user-avatar"
                    @error="onAvatarError"
                  />
                  <i v-else class="fas fa-user-circle user-avatar-icon"></i>
                </div>
                <span class="user-name-text">{{ authStore.user?.name }}</span>
              </router-link>
            </li>
            <li class="nav-item">
              <button class="nav-link logout-link" @click="handleLogout">
                <i class="fas fa-sign-out-alt"></i>
                Logout
              </button>
            </li>
          </template>
        </ul>
      </div>
    </div>

    <ConfirmationDialog
      :isOpen="showLogoutDialog"
      title="Logout"
      message="Are you sure you want to log out?"
      confirmText="Logout"
      confirmIcon="fas fa-sign-out-alt"
      confirmButtonClass="btn-danger"
      @confirm="handleConfirmLogout"
      @cancel="showLogoutDialog = false"
      @update:isOpen="showLogoutDialog = $event"
    />
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useToast } from '../composables/useToast'
import ConfirmationDialog from './ConfirmationDialog.vue'

const router = useRouter()
const authStore = useAuthStore()
const { success } = useToast()

const isScrolled = ref(false)
const avatarError = ref(false)
const showLogoutDialog = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 10
}

const handleLogout = () => {
  showLogoutDialog.value = true
}

const handleConfirmLogout = () => {
  authStore.logout()
  success('Logged out successfully')
  router.push('/')
  showLogoutDialog.value = false
}

const onAvatarError = () => {
  // Show icon instead of broken image
  avatarError.value = true
}

// Reset avatar error when avatarUrl changes
watch(() => authStore.user?.avatarUrl, () => {
  avatarError.value = false
})

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  // Check authentication status on mount
  authStore.checkAuth()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.navbar-custom {
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(226, 232, 240, 0.8);
  padding: 0.875rem 0;
  position: sticky;
  top: 0;
  z-index: 1000;
  transition: all 0.2s ease;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.navbar-custom.scrolled {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  padding: 0.75rem 0;
}

.navbar-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

@media (min-width: 640px) {
  .navbar-container {
    padding: 0 1.5rem;
  }
}

@media (min-width: 1024px) {
  .navbar-container {
    padding: 0 2rem;
  }
}

.navbar-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  transition: transform 0.2s ease;
  font-weight: 800;
  font-size: 1.25rem;
  color: #0f172a;
}

.navbar-brand:hover {
  transform: translateY(-1px);
}

.logo-wrapper {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  border-radius: 0.5rem;
  padding: 0.5rem;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(99, 102, 241, 0.3);
}

.navbar-brand:hover .logo-wrapper {
  transform: rotate(5deg) scale(1.05);
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.4);
}

.logo-icon {
  width: 100%;
  height: 100%;
  color: #ffffff;
  transition: transform 0.3s ease;
}

.logo-text {
  font-size: 1.25rem;
  font-weight: 800;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  transition: all 0.3s ease;
}

.navbar-brand:hover .logo-text {
  background: linear-gradient(135deg, #4f46e5 0%, #6366f1 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.navbar-nav {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-item {
  margin: 0;
}

.nav-link {
  color: #475569 !important;
  font-weight: 500;
  font-size: 0.9375rem;
  padding: 0.625rem 1rem !important;
  transition: all 0.2s ease;
  border-radius: 0.5rem;
  position: relative;
  text-decoration: none;
  display: block;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0.375rem;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%);
  transition: width 0.3s ease;
  border-radius: 9999px;
}

.nav-link:hover {
  color: #6366f1 !important;
  background: rgba(99, 102, 241, 0.05);
}

.nav-link:hover::after {
  width: 70%;
}

.nav-link.router-link-active {
  color: #6366f1 !important;
  font-weight: 600;
  background: rgba(99, 102, 241, 0.08);
}

.nav-link.router-link-active::after {
  width: 80%;
}

.admin-link {
  background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%) !important;
  color: #ffffff !important;
  margin-left: 0.5rem;
  box-shadow: 0 2px 8px rgba(99, 102, 241, 0.3);
  -webkit-text-fill-color: #ffffff !important;
}

.admin-link::after {
  display: none;
}

.admin-link:hover {
  background: linear-gradient(135deg, #4f46e5 0%, #6366f1 100%) !important;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.4);
  color: #ffffff !important;
  -webkit-text-fill-color: #ffffff !important;
}

.admin-link.router-link-active {
  color: #ffffff !important;
  -webkit-text-fill-color: #ffffff !important;
}

.btn-signup-link {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;
  color: #ffffff !important;
  margin-left: 0.5rem;
  box-shadow: 0 2px 8px rgba(16, 185, 129, 0.3);
  -webkit-text-fill-color: #ffffff !important;
}

.btn-signup-link::after {
  display: none;
}

.btn-signup-link:hover {
  background: linear-gradient(135deg, #059669 0%, #10b981 100%) !important;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4);
  color: #ffffff !important;
  -webkit-text-fill-color: #ffffff !important;
}

.btn-signup-link.router-link-active {
  color: #ffffff !important;
  -webkit-text-fill-color: #ffffff !important;
}

.logout-link {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%) !important;
  color: #ffffff !important;
  margin-left: 0.5rem;
  box-shadow: 0 2px 8px rgba(239, 68, 68, 0.3);
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.logout-link::after {
  display: none;
}

.logout-link:hover {
  background: linear-gradient(135deg, #dc2626 0%, #ef4444 100%) !important;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.4);
  color: #ffffff !important;
}

.logout-link i {
  font-size: 0.875rem;
}

.user-name {
  color: #6366f1 !important;
  font-weight: 600;
  margin-left: 0.5rem;
  cursor: default;
}

.user-name::after {
  display: none;
}

.profile-link {
  color: #6366f1 !important;
  font-weight: 600;
  margin-left: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.profile-link:hover {
  color: #4f46e5 !important;
  background: rgba(99, 102, 241, 0.1) !important;
}

.user-avatar-wrapper {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  flex-shrink: 0;
}

.user-avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
}

.user-avatar-icon {
  font-size: 1.125rem;
  color: #ffffff;
}

.user-name-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 150px;
}

.profile-link i {
  font-size: 1.125rem;
}

.profile-link.router-link-active {
  color: #6366f1 !important;
  background: rgba(99, 102, 241, 0.15) !important;
}


.navbar-toggler {
  border: 1px solid #cbd5e1;
  border-radius: 0.5rem;
  padding: 0.5rem 0.75rem;
  background: transparent;
  cursor: pointer;
}

.navbar-toggler:focus {
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  outline: none;
}

.navbar-toggler-icon {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='%23334155' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e");
  width: 24px;
  height: 24px;
}

@media (max-width: 991px) {
  .navbar-collapse {
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid rgba(226, 232, 240, 0.8);
  }
  
  .navbar-nav {
    flex-direction: column;
    align-items: stretch;
    gap: 0.25rem;
  }
  
  .nav-link {
    margin: 0;
    width: 100%;
  }
  
  .admin-link,
  .btn-signup-link,
  .logout-link {
    margin-left: 0;
    margin-top: 0.5rem;
  }
  
  .user-name {
    margin-left: 0;
    margin-top: 0.5rem;
  }
}

@media (min-width: 992px) {
  .navbar-nav {
    margin-left: auto;
  }
}
</style>
