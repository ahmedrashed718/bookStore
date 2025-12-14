<template>
  <div class="admin-books">
    <div class="page-header">
      <div class="header-content">
        <h1 class="page-title">
          <i class="fas fa-book-open"></i>
          Manage Books
        </h1>
        <p class="page-subtitle">View, edit, and delete books in your collection</p>
      </div>
      <div class="header-actions">
        <router-link to="/admin/books/new" class="btn btn-primary btn-add">
          <i class="fas fa-plus"></i>
          <span>Add New Book</span>
        </router-link>
      </div>
    </div>

    <div class="content-section">
      <SkeletonLoader v-if="booksStore.loading" type="table" :count="5" />

      <div v-else-if="booksStore.error" class="error-message">
        <i class="fas fa-exclamation-circle"></i>
        <span>{{ booksStore.error }}</span>
      </div>

      <EmptyState
        v-else-if="booksStore.books.length === 0"
        title="No books found"
        description="Get started by adding your first book to the collection."
      >
        <template #icon>
          <i class="fas fa-book fa-4x"></i>
        </template>
        <template #action>
          <router-link to="/admin/books/new" class="btn btn-primary">
            Add Your First Book
          </router-link>
        </template>
      </EmptyState>

      <div v-else class="table-container">
        <div class="table-wrapper">
          <table class="admin-table">
            <thead>
              <tr>
                <th class="col-cover">Cover</th>
                <th class="col-title">Title</th>
                <th class="col-author">Author</th>
                <th class="col-year">Year</th>
                <th class="col-tags">Tags</th>
                <th class="col-actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="book in booksStore.books" :key="book.id" class="table-row">
                <td class="col-cover">
                  <div class="cover-image-wrapper">
                    <img
                      v-if="book.coverUrl"
                      :src="book.coverUrl"
                      :alt="book.title"
                      loading="lazy"
                      @load="onImageLoad"
                      @error="onImageError"
                    />
                    <div v-else class="cover-placeholder">
                      <i class="fas fa-book"></i>
                    </div>
                  </div>
                </td>
                <td class="col-title">
                  <div class="book-title-cell">
                    <strong>{{ book.title }}</strong>
                  </div>
                </td>
                <td class="col-author">
                  <span v-if="getAuthorName(book.authorId)" class="author-name">
                    {{ getAuthorName(book.authorId) }}
                  </span>
                  <span v-else class="text-muted">Unknown</span>
                </td>
                <td class="col-year">
                  <span class="year-badge">{{ book.year }}</span>
                </td>
                <td class="col-tags">
                  <div class="tags-container">
                    <span
                      v-for="tag in book.tags"
                      :key="tag"
                      class="tag-badge"
                    >
                      {{ tag }}
                    </span>
                    <span v-if="!book.tags || book.tags.length === 0" class="text-muted">—</span>
                  </div>
                </td>
                <td class="col-actions">
                  <div class="action-buttons">
                    <router-link
                      :to="`/admin/books/${book.id}/edit`"
                      class="btn-action btn-edit"
                      title="Edit"
                    >
                      <i class="fas fa-edit"></i>
                    </router-link>
                    <button
                      @click="handleDeleteClick(book.id)"
                      class="btn-action btn-delete"
                      :disabled="deletingId === book.id"
                      :title="deletingId === book.id ? 'Deleting...' : 'Delete'"
                    >
                      <i v-if="deletingId !== book.id" class="fas fa-trash"></i>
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
      title="Delete Book"
      message="Are you sure you want to delete this book? This action cannot be undone."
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
import { useBooksStore } from '../../stores/books'
import { useAuthorsStore } from '../../stores/authors'
import { useToast } from '../../composables/useToast'
import SkeletonLoader from '../../components/SkeletonLoader.vue'
import EmptyState from '../../components/EmptyState.vue'
import ConfirmationDialog from '../../components/ConfirmationDialog.vue'

const booksStore = useBooksStore()
const authorsStore = useAuthorsStore()
const { success, error } = useToast()
const deletingId = ref(null)
const showConfirmDialog = ref(false)
const bookToDelete = ref(null)

const getAuthorName = (authorId) => {
  const author = authorsStore.authors.find(a => a.id === authorId)
  return author ? author.name : null
}

const onImageLoad = (event) => {
  event.target.style.opacity = '1'
}

const onImageError = (event) => {
  event.target.style.display = 'none'
  const placeholder = event.target.nextElementSibling
  if (placeholder && placeholder.classList.contains('cover-placeholder')) {
    placeholder.style.display = 'flex'
  }
}

const handleDeleteClick = (id) => {
  bookToDelete.value = id
  showConfirmDialog.value = true
}

const handleConfirmDelete = async () => {
  if (!bookToDelete.value) return

  deletingId.value = bookToDelete.value
  showConfirmDialog.value = false
  
  try {
    await booksStore.remove(bookToDelete.value)
    success('Book deleted successfully')
  } catch (err) {
    error('Failed to delete book')
  } finally {
    deletingId.value = null
    bookToDelete.value = null
  }
}

const handleCancelDelete = () => {
  showConfirmDialog.value = false
  bookToDelete.value = null
}

onMounted(async () => {
  await Promise.all([
    booksStore.fetchList(),
    authorsStore.fetchList()
  ])
})
</script>

<style scoped>
.admin-books {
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
  color: #6366f1;
  font-size: 0.9em;
  filter: drop-shadow(0 2px 4px rgba(99, 102, 241, 0.2));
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
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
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

.col-cover {
  width: 80px;
}

.col-title {
  min-width: 200px;
}

.col-author {
  min-width: 150px;
}

.col-year {
  width: 100px;
}

.col-tags {
  min-width: 150px;
}

.col-actions {
  width: 120px;
  text-align: right;
}

.cover-image-wrapper {
  width: 60px;
  height: 90px;
  border-radius: 0.5rem;
  overflow: hidden;
  background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: relative;
}

.cover-image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  opacity: 1;
  transition: opacity 0.3s;
}

.cover-placeholder {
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

.book-title-cell {
  font-weight: 600;
  color: #0f172a;
}

.author-name {
  color: #0f172a;
  font-weight: 500;
}

.year-badge {
  display: inline-block;
  padding: 0.375rem 0.75rem;
  background: #e0e7ff;
  color: #6366f1;
  border-radius: 0.5rem;
  font-weight: 600;
  font-size: 0.875rem;
}

.tags-container {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag-badge {
  display: inline-block;
  padding: 0.25rem 0.625rem;
  background: #f1f5f9;
  color: #475569;
  border-radius: 0.375rem;
  font-size: 0.8125rem;
  font-weight: 500;
  white-space: nowrap;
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
  border-top-color: #6366f1;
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

.cover-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #94a3b8;
  font-size: 1.5rem;
}

@media (max-width: 768px) {
  .admin-books {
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
  
  .col-cover {
    width: 60px;
  }
  
  .cover-image-wrapper {
    width: 50px;
    height: 75px;
  }
  
  .col-title {
    min-width: 150px;
  }
  
  .col-author {
    min-width: 120px;
  }
}
</style>
