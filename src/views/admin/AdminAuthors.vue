<template>
  <div class="admin-authors">
    <div class="page-header">
      <div class="header-content">
        <h1 class="page-title">
          <i class="fas fa-users"></i>
          Manage Authors
        </h1>
        <p class="page-subtitle">View, edit, and delete authors in your collection</p>
      </div>
      <div class="header-actions">
        <router-link to="/admin/authors/new" class="btn btn-success btn-add">
          <i class="fas fa-plus"></i>
          <span>Add New Author</span>
        </router-link>
      </div>
    </div>

    <div class="content-section">
      <SkeletonLoader v-if="authorsStore.loading" type="table" :count="5" />

      <div v-else-if="authorsStore.error" class="error-message">
        <i class="fas fa-exclamation-circle"></i>
        <span>{{ authorsStore.error }}</span>
      </div>

      <EmptyState
        v-else-if="authorsStore.authors.length === 0"
        title="No authors found"
        description="Get started by adding your first author to the collection."
      >
        <template #icon>
          <i class="fas fa-user fa-4x"></i>
        </template>
        <template #action>
          <router-link to="/admin/authors/new" class="btn btn-success">
            Add Your First Author
          </router-link>
        </template>
      </EmptyState>

      <div v-else class="table-container">
        <div class="table-wrapper">
          <table class="admin-table">
            <thead>
              <tr>
                <th class="col-avatar">Avatar</th>
                <th class="col-name">Name</th>
                <th class="col-bio">Biography</th>
                <th class="col-actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="author in authorsStore.authors" :key="author.id" class="table-row">
                <td class="col-avatar">
                  <div class="avatar-wrapper">
                    <img
                      v-if="author.avatarUrl"
                      :src="author.avatarUrl"
                      :alt="author.name"
                      loading="lazy"
                      @load="onImageLoad"
                      @error="onImageError"
                    />
                    <div v-else class="avatar-placeholder">
                      <i class="fas fa-user"></i>
                    </div>
                  </div>
                </td>
                <td class="col-name">
                  <div class="author-name-cell">
                    <strong>{{ author.name }}</strong>
                  </div>
                </td>
                <td class="col-bio">
                  <div class="bio-text">
                    {{ truncate(author.bio, 120) || 'No biography available' }}
                  </div>
                </td>
                <td class="col-actions">
                  <div class="action-buttons">
                    <router-link
                      :to="`/admin/authors/${author.id}/edit`"
                      class="btn-action btn-edit"
                      title="Edit"
                    >
                      <i class="fas fa-edit"></i>
                    </router-link>
                    <button
                      @click="handleDeleteClick(author.id)"
                      class="btn-action btn-delete"
                      :disabled="deletingId === author.id"
                      :title="deletingId === author.id ? 'Deleting...' : 'Delete'"
                    >
                      <i v-if="deletingId !== author.id" class="fas fa-trash"></i>
                      <span v-else class="spinner-small"></span>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <ConfirmationDialog
      :is-open="showConfirmDialog"
      title="Delete Author"
      message="Are you sure you want to delete this author? This action cannot be undone."
      confirm-text="Delete"
      confirm-icon="fas fa-trash"
      :loading="deletingId !== null"
      @confirm="handleConfirmDelete"
      @cancel="handleCancelDelete"
      @update:is-open="showConfirmDialog = $event"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthorsStore } from '../../stores/authors'
import { useToast } from '../../composables/useToast'
import SkeletonLoader from '../../components/SkeletonLoader.vue'
import EmptyState from '../../components/EmptyState.vue'
import ConfirmationDialog from '../../components/ConfirmationDialog.vue'

const authorsStore = useAuthorsStore()
const { success, error } = useToast()
const deletingId = ref(null)
const showConfirmDialog = ref(false)
const authorToDelete = ref(null)

const truncate = (text, length) => {
  if (!text) return ''
  return text.length > length ? text.substring(0, length) + '...' : text
}

const onImageLoad = (event) => {
  event.target.style.opacity = '1'
}

const onImageError = (event) => {
  event.target.style.display = 'none'
  const placeholder = event.target.nextElementSibling
  if (placeholder && placeholder.classList.contains('avatar-placeholder')) {
    placeholder.style.display = 'flex'
  }
}

const handleDeleteClick = (id) => {
  authorToDelete.value = id
  showConfirmDialog.value = true
}

const handleConfirmDelete = async () => {
  if (!authorToDelete.value) return

  deletingId.value = authorToDelete.value
  showConfirmDialog.value = false
  
  try {
    await authorsStore.remove(authorToDelete.value)
    success('Author deleted successfully')
  } catch (err) {
    error('Failed to delete author')
  } finally {
    deletingId.value = null
    authorToDelete.value = null
  }
}

const handleCancelDelete = () => {
  showConfirmDialog.value = false
  authorToDelete.value = null
}

onMounted(async () => {
  await authorsStore.fetchList()
})
</script>

<style scoped>
.admin-authors {
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.page-header {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 2px solid #e2e8f0;
}

@media (min-width: 768px) {
  .page-header {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-end;
  }
}

.header-content {
  flex: 1;
}

.page-title {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 0.5rem;
  letter-spacing: -0.02em;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.page-title i {
  color: #10b981;
  font-size: 0.9em;
  filter: drop-shadow(0 2px 4px rgba(16, 185, 129, 0.2));
  transition: transform 0.3s ease;
  display: inline-block;
  margin-right: 0.5rem;
  font-style: normal;
  font-variant: normal;
  text-rendering: auto;
  line-height: 1;
}

.page-title:hover i {
  transform: scale(1.1) rotate(5deg);
}

.page-subtitle {
  font-size: 1rem;
  color: #64748b;
  margin: 0;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn-add {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 1.75rem;
  font-weight: 600;
  white-space: nowrap;
}

.btn-add i {
  margin-right: 0.5rem;
}

.content-section {
  min-height: 400px;
}

.table-container {
  background: #ffffff;
  border-radius: 1rem;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
  overflow: hidden;
}

.table-wrapper {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.admin-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9375rem;
}

.admin-table thead {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: #ffffff;
}

.admin-table thead th {
  padding: 1.25rem 1rem;
  font-weight: 600;
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  text-align: left;
  white-space: nowrap;
}

.admin-table tbody tr {
  border-bottom: 1px solid #e2e8f0;
  transition: background-color 0.2s;
}

.admin-table tbody tr:hover {
  background: #f8fafc;
}

.admin-table tbody tr:last-child {
  border-bottom: none;
}

.admin-table tbody td {
  padding: 1.25rem 1rem;
  vertical-align: middle;
}

.col-avatar {
  width: 100px;
}

.col-name {
  min-width: 200px;
}

.col-bio {
  min-width: 300px;
}

.col-actions {
  width: 120px;
  text-align: right;
}

.avatar-wrapper {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  overflow: hidden;
  background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 3px solid #ffffff;
  position: relative;
}

.avatar-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  opacity: 1;
  transition: opacity 0.3s;
}

.avatar-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #94a3b8;
  position: absolute;
  top: 0;
  left: 0;
}

.author-name-cell {
  font-weight: 600;
  color: #0f172a;
  font-size: 1rem;
}

.bio-text {
  color: #64748b;
  line-height: 1.6;
  font-size: 0.9375rem;
}

.action-buttons {
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
}

.btn-action {
  width: 36px;
  height: 36px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s;
  background: transparent;
  color: #64748b;
  padding: 0;
}

.btn-action:hover:not(:disabled) {
  transform: scale(1.1);
}

.btn-edit:hover {
  background: #e0e7ff;
  color: #6366f1;
}

.btn-delete:hover:not(:disabled) {
  background: #fee2e2;
  color: #ef4444;
}

.btn-action:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.spinner-small {
  width: 16px;
  height: 16px;
  border: 2px solid #e2e8f0;
  border-top-color: #10b981;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.error-message {
  background: #fee2e2;
  border: 2px solid #ef4444;
  color: #991b1b;
  padding: 1rem 1.5rem;
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 2rem;
}

.error-message i {
  font-size: 1.25rem;
  flex-shrink: 0;
}

.avatar-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #94a3b8;
  font-size: 1.5rem;
}

@media (max-width: 768px) {
  .admin-authors {
    padding: 1.5rem 1rem;
  }
  
  .page-header {
    margin-bottom: 2rem;
  }
  
  .admin-table {
    font-size: 0.875rem;
  }
  
  .admin-table thead th,
  .admin-table tbody td {
    padding: 0.875rem 0.75rem;
  }
  
  .col-avatar {
    width: 80px;
  }
  
  .avatar-wrapper {
    width: 60px;
    height: 60px;
  }
  
  .col-bio {
    min-width: 200px;
  }
}
</style>
