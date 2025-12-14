<template>
  <div class="container">
    <LoadingSpinner v-if="authorsStore.loading" />

    <div v-else-if="authorsStore.error" class="alert alert-danger">
      {{ authorsStore.error }}
    </div>

    <EmptyState
      v-else-if="!author"
      title="Author not found"
      description="The author you're looking for doesn't exist or has been removed."
    >
      <template #icon>
        <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" fill="currentColor" viewBox="0 0 16 16">
          <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4zm-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10z"/>
        </svg>
      </template>
      <template #action>
        <router-link to="/authors" class="btn btn-primary">
          Back to Authors
        </router-link>
      </template>
    </EmptyState>

    <div v-else class="author-details">
      <div class="author-details-header">
        <div class="author-avatar-wrapper">
          <img
            v-if="author.avatarUrl"
            :src="author.avatarUrl"
            :alt="author.name"
            class="author-avatar"
            loading="lazy"
            @load="onImageLoad"
            @error="onImageError"
          />
          <div v-else class="author-avatar-placeholder">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4zm-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10z"/>
            </svg>
          </div>
        </div>
        <h1 class="author-name-title">{{ author.name }}</h1>
      </div>

      <div v-if="author.bio" class="author-bio-section">
        <h3>Biography</h3>
        <p>{{ author.bio }}</p>
      </div>

      <div v-if="authorBooks.length > 0" class="author-books-section">
        <h3>Books by {{ author.name }}</h3>
        <div class="books-grid">
          <div
            v-for="book in authorBooks"
            :key="book.id"
            class="book-item"
          >
            <BookCard :book="book" />
          </div>
        </div>
      </div>

      <div v-else class="no-books">
        <p class="text-muted">No books found for this author.</p>
      </div>

      <div class="author-details-actions">
        <router-link to="/authors" class="btn btn-outline-primary">
          ← Back to Authors
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthorsStore } from '../stores/authors'
import { useBooksStore } from '../stores/books'
import BookCard from '../components/BookCard.vue'
import LoadingSpinner from '../components/LoadingSpinner.vue'
import EmptyState from '../components/EmptyState.vue'

const route = useRoute()
const authorsStore = useAuthorsStore()
const booksStore = useBooksStore()

const author = computed(() => authorsStore.currentAuthor)
const authorBooks = computed(() => {
  if (!author.value) return []
  return booksStore.books.filter(book => book.authorId === author.value.id)
})

const onImageLoad = (event) => {
  event.target.style.opacity = '1'
  event.target.classList.add('loaded')
}

const onImageError = (event) => {
  event.target.style.display = 'none'
  const placeholder = event.target.nextElementSibling
  if (placeholder && placeholder.classList.contains('author-avatar-placeholder')) {
    placeholder.style.display = 'flex'
  }
}

onMounted(async () => {
  const authorId = parseInt(route.params.id)
  await Promise.all([
    authorsStore.fetchById(authorId),
    booksStore.fetchList()
  ])
})
</script>

<style scoped>
.author-details {
  max-width: 900px;
  margin: 0 auto;
}

.author-details-header {
  text-align: center;
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid #e5e7eb;
}

.author-avatar-wrapper {
  margin-bottom: 1.5rem;
}

.author-avatar {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  opacity: 1;
  transition: opacity 0.3s ease;
  display: block;
  margin: 0 auto;
}

.author-avatar.loaded {
  opacity: 1;
}

.author-avatar-placeholder {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  background: #f5f3f0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #9ca3af;
  margin: 0 auto;
}

.author-name-title {
  font-size: clamp(2rem, 5vw, 3rem);
  margin: 0;
}

.author-bio-section {
  margin-bottom: 3rem;
}

.author-bio-section h3 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
}

.author-bio-section p {
  font-size: 1rem;
  line-height: 1.7;
  color: #374151;
}

.author-books-section {
  margin-bottom: 3rem;
}

.author-books-section h3 {
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
}

.books-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .books-grid {
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  }
}

.book-item {
  width: 100%;
}

.no-books {
  text-align: center;
  padding: 2rem;
  margin-bottom: 2rem;
}

.author-details-actions {
  padding-top: 2rem;
  border-top: 1px solid #e5e7eb;
}
</style>
