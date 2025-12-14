<template>
  <div class="container">
    <LoadingSpinner v-if="booksStore.loading" />

    <div v-else-if="booksStore.error" class="alert alert-danger">
      {{ booksStore.error }}
    </div>

    <EmptyState
      v-else-if="!book"
      title="Book not found"
      description="The book you're looking for doesn't exist or has been removed."
    >
      <template #icon>
        <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" fill="currentColor" viewBox="0 0 16 16">
          <path d="M1 2.828c.885-.37 2.154-.769 3.388-.893 1.33-.134 2.458.063 3.112.752v9.746c-.935-.53-2.12-.603-3.213-.493-1.18.12-2.37.461-3.287.811V2.828zm7.5-.141c.654-.689 1.782-.886 3.112-.752 1.234.124 2.503.523 3.388.893v9.923c-.918-.35-2.107-.692-3.287-.81-1.094-.111-2.278-.039-3.213.492V2.687zM8 1.783C7.015.936 5.587.81 4.287.94c-1.514.153-3.042.672-3.994 1.105A.5.5 0 0 0 0 2.5v11a.5.5 0 0 0 .707.455c.882-.4 2.303-.881 3.68-1.02 1.409-.142 2.59.087 3.223.87a.5.5 0 0 0 .78 0c.633-.783 1.814-1.012 3.222-.87 1.378.139 2.8.62 3.681 1.02A.5.5 0 0 0 16 13.5v-11a.5.5 0 0 0-.293-.455c-.952-.433-2.48-.952-3.994-1.105C10.413.81 8.985.936 8 1.783z"/>
        </svg>
      </template>
      <template #action>
        <router-link to="/books" class="btn btn-primary">
          Back to Books
        </router-link>
      </template>
    </EmptyState>

    <div v-else class="book-details">
      <div class="book-details-image">
        <div class="image-wrapper">
          <img
            v-if="book.coverUrl"
            :src="book.coverUrl"
            :alt="book.title"
            loading="lazy"
            @load="onImageLoad"
            @error="onImageError"
          />
          <div v-else class="book-image-placeholder">
            <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="currentColor" viewBox="0 0 16 16">
              <path d="M1 2.828c.885-.37 2.154-.769 3.388-.893 1.33-.134 2.458.063 3.112.752v9.746c-.935-.53-2.12-.603-3.213-.493-1.18.12-2.37.461-3.287.811V2.828zm7.5-.141c.654-.689 1.782-.886 3.112-.752 1.234.124 2.503.523 3.388.893v9.923c-.918-.35-2.107-.692-3.287-.81-1.094-.111-2.278-.039-3.213.492V2.687zM8 1.783C7.015.936 5.587.81 4.287.94c-1.514.153-3.042.672-3.994 1.105A.5.5 0 0 0 0 2.5v11a.5.5 0 0 0 .707.455c.882-.4 2.303-.881 3.68-1.02 1.409-.142 2.59.087 3.223.87a.5.5 0 0 0 .78 0c.633-.783 1.814-1.012 3.222-.87 1.378.139 2.8.62 3.681 1.02A.5.5 0 0 0 16 13.5v-11a.5.5 0 0 0-.293-.455c-.952-.433-2.48-.952-3.994-1.105C10.413.81 8.985.936 8 1.783z"/>
            </svg>
          </div>
        </div>
      </div>
      <div class="book-details-content">
        <h1 class="book-details-title">{{ book.title }}</h1>
        <div class="book-details-meta">
          <div class="meta-item">
            <span class="meta-label">Published:</span>
            <span class="meta-value">{{ book.year }}</span>
          </div>
          <div v-if="author" class="meta-item">
            <span class="meta-label">Author:</span>
            <router-link :to="`/authors/${author.id}`" class="meta-link">
              {{ author.name }}
            </router-link>
          </div>
        </div>
        <div v-if="book.tags && book.tags.length" class="book-tags">
          <span
            v-for="tag in book.tags"
            :key="tag"
            class="book-tag"
          >
            {{ tag }}
          </span>
        </div>
        <div v-if="book.description" class="book-description">
          <h3>About This Book</h3>
          <p>{{ book.description }}</p>
        </div>
        <div class="book-details-actions">
          <router-link to="/books" class="btn btn-outline-primary">
            ← Back to Books
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useBooksStore } from '../stores/books'
import { useAuthorsStore } from '../stores/authors'
import LoadingSpinner from '../components/LoadingSpinner.vue'
import EmptyState from '../components/EmptyState.vue'

const route = useRoute()
const booksStore = useBooksStore()
const authorsStore = useAuthorsStore()

const book = computed(() => booksStore.currentBook)
const author = computed(() => {
  if (!book.value) return null
  return authorsStore.authors.find(a => a.id === book.value.authorId) || null
})

const onImageLoad = (event) => {
  event.target.style.opacity = '1'
  event.target.classList.add('loaded')
}

const onImageError = (event) => {
  event.target.style.display = 'none'
  const placeholder = event.target.nextElementSibling
  if (placeholder && placeholder.classList.contains('book-image-placeholder')) {
    placeholder.style.display = 'flex'
  }
}

onMounted(async () => {
  const bookId = parseInt(route.params.id)
  await booksStore.fetchById(bookId)
  if (book.value && book.value.authorId) {
    await authorsStore.fetchList()
  }
})
</script>

<style scoped>
.book-details {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  max-width: 1100px;
  margin: 0 auto;
  animation: fadeIn 0.5s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (min-width: 768px) {
  .book-details {
    grid-template-columns: 350px 1fr;
    gap: 4rem;
  }
}

.book-details-image {
  width: 100%;
}

.image-wrapper {
  position: sticky;
  top: 100px;
  width: 100%;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  border: 4px solid #ffffff;
  transition: transform 0.3s;
}

.image-wrapper:hover {
  transform: scale(1.02);
}

.book-details-image img {
  width: 100%;
  height: auto;
  display: block;
  opacity: 1;
  transition: opacity 0.3s ease;
}

.book-details-image img.loaded {
  opacity: 1;
}

.book-image-placeholder {
  width: 100%;
  aspect-ratio: 2 / 3;
  background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #94a3b8;
}

.book-details-content {
  display: flex;
  flex-direction: column;
}

.book-details-title {
  font-size: clamp(1.75rem, 4vw, 3rem);
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 1.5rem;
  line-height: 1.2;
  letter-spacing: -0.02em;
  position: relative;
  padding-bottom: 1rem;
}

.book-details-title::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 80px;
  height: 4px;
  background: linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%);
  border-radius: 2px;
}

.book-details-meta {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border-radius: 1rem;
  border: 1px solid #e2e8f0;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1rem;
}

.meta-label {
  font-weight: 700;
  color: #6366f1;
  min-width: 100px;
}

.meta-value {
  color: #0f172a;
  font-weight: 500;
}

.meta-link {
  color: #6366f1;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.2s;
  position: relative;
  padding-bottom: 2px;
}

.meta-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: #6366f1;
  transition: width 0.3s;
}

.meta-link:hover {
  color: #4f46e5;
}

.meta-link:hover::after {
  width: 100%;
}

.book-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 2rem;
}

.book-tag {
  padding: 0.5rem 1rem;
  background: linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%);
  color: #6366f1;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 600;
  border: 1px solid #c7d2fe;
  transition: all 0.3s;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
}

.book-tag:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 6px -1px rgba(99, 102, 241, 0.3), 0 2px 4px -1px rgba(99, 102, 241, 0.2);
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  color: #ffffff;
  border-color: #6366f1;
}

.book-description {
  margin-bottom: 2.5rem;
  padding: 2rem;
  background: #ffffff;
  border-radius: 1rem;
  border-left: 4px solid #6366f1;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
}

.book-description h3 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 1rem;
}

.book-description p {
  font-size: 1.0625rem;
  line-height: 1.8;
  color: #334155;
  text-align: justify;
  margin: 0;
}

.book-details-actions {
  margin-top: auto;
  padding-top: 2rem;
  border-top: 2px solid #e2e8f0;
}

@media (max-width: 767px) {
  .book-details {
    gap: 2rem;
  }
  
  .image-wrapper {
    position: relative;
    top: 0;
  }
  
  .book-details-meta {
    padding: 1.25rem;
  }
  
  .book-description {
    padding: 1.5rem;
  }
  
  .meta-label {
    min-width: 80px;
    font-size: 0.9375rem;
  }
}
</style>
