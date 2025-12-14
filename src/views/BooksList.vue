<template>
  <div class="container">
    <div class="page-header">
      <h1>Our Books Collection</h1>
      <p class="page-subtitle">Discover amazing books from talented authors</p>
    </div>

    <div class="filters-section">
      <div class="filter-item">
        <SearchInput
          v-model="searchTerm"
          placeholder="Search by title..."
          @update:modelValue="handleSearch"
        />
      </div>
      <div class="filter-item">
        <div class="modern-select-wrapper">
          <select
            v-model="selectedAuthorId"
            class="modern-select"
            @change="handleFilter"
          >
            <option value="">All Authors</option>
            <option
              v-for="author in authorsStore.authors"
              :key="author.id"
              :value="author.id"
            >
              {{ author.name }}
            </option>
          </select>
        </div>
      </div>
    </div>

    <div class="content-section">
      <SkeletonLoader v-if="booksStore.loading" type="card" :count="8" />

      <div v-else-if="booksStore.error" class="alert alert-danger">
        <strong>Error:</strong> {{ booksStore.error }}
      </div>

      <EmptyState
        v-else-if="booksStore.books.length === 0"
        title="No books found"
        description="Try adjusting your search or filter criteria."
      >
        <template #icon>
          <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" fill="currentColor" viewBox="0 0 16 16">
            <path d="M1 2.828c.885-.37 2.154-.769 3.388-.893 1.33-.134 2.458.063 3.112.752v9.746c-.935-.53-2.12-.603-3.213-.493-1.18.12-2.37.461-3.287.811V2.828zm7.5-.141c.654-.689 1.782-.886 3.112-.752 1.234.124 2.503.523 3.388.893v9.923c-.918-.35-2.107-.692-3.287-.81-1.094-.111-2.278-.039-3.213.492V2.687zM8 1.783C7.015.936 5.587.81 4.287.94c-1.514.153-3.042.672-3.994 1.105A.5.5 0 0 0 0 2.5v11a.5.5 0 0 0 .707.455c.882-.4 2.303-.881 3.68-1.02 1.409-.142 2.59.087 3.223.87a.5.5 0 0 0 .78 0c.633-.783 1.814-1.012 3.222-.87 1.378.139 2.8.62 3.681 1.02A.5.5 0 0 0 16 13.5v-11a.5.5 0 0 0-.293-.455c-.952-.433-2.48-.952-3.994-1.105C10.413.81 8.985.936 8 1.783z"/>
          </svg>
        </template>
      </EmptyState>

      <div v-else class="books-grid">
        <div
          v-for="(book, index) in booksStore.books"
          :key="book.id"
          class="book-item"
          :style="{ animationDelay: `${index * 0.05}s` }"
        >
          <BookCard :book="book" />
        </div>
      </div>
    </div>

    <div v-if="booksStore.books.length > 0 && !booksStore.loading" class="results-info">
      <p class="text-muted">
        Showing <strong>{{ booksStore.books.length }}</strong> book{{ booksStore.books.length !== 1 ? 's' : '' }}
        <span v-if="searchTerm || selectedAuthorId" class="filter-badge">
          (filtered)
        </span>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useBooksStore } from '../stores/books'
import { useAuthorsStore } from '../stores/authors'
import BookCard from '../components/BookCard.vue'
import SearchInput from '../components/SearchInput.vue'
import SkeletonLoader from '../components/SkeletonLoader.vue'
import EmptyState from '../components/EmptyState.vue'

const booksStore = useBooksStore()
const authorsStore = useAuthorsStore()
const searchTerm = ref('')
const selectedAuthorId = ref('')
let searchTimeout = null

const handleSearch = () => {
  if (searchTimeout) {
    clearTimeout(searchTimeout)
  }
  searchTimeout = setTimeout(() => {
    booksStore.fetchList(searchTerm.value, selectedAuthorId.value || null)
  }, 300)
}

const handleFilter = () => {
  booksStore.fetchList(searchTerm.value, selectedAuthorId.value || null)
}

watch(selectedAuthorId, () => {
  handleFilter()
})

onMounted(async () => {
  await Promise.all([
    booksStore.fetchList(),
    authorsStore.fetchList()
  ])
})
</script>

<style scoped>
.page-header {
  text-align: center;
  margin-bottom: 3rem;
}

.page-header h1 {
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 800;
  color: #0f172a;
  margin: 0 0 0.75rem 0;
  letter-spacing: -0.02em;
}

.page-subtitle {
  font-size: 1.125rem;
  color: #64748b;
  margin: 0;
}

.filters-section {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin-bottom: 3rem;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

@media (min-width: 640px) {
  .filters-section {
    grid-template-columns: 2fr 1fr;
    gap: 1.5rem;
  }
}

.filter-item {
  width: 100%;
}

.content-section {
  min-height: 400px;
}

.books-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  justify-items: center;
  align-items: start;
}

@media (min-width: 480px) {
  .books-grid {
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  }
}

@media (min-width: 640px) {
  .books-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 2.5rem;
  }
}

@media (min-width: 1024px) {
  .books-grid {
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  }
}

.book-item {
  width: 100%;
  max-width: 220px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  animation: fadeInUp 0.6s ease-out both;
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

@media (max-width: 479px) {
  .books-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
  
  .book-item {
    max-width: none;
  }
}

.results-info {
  text-align: center;
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid #e2e8f0;
}

.results-info p {
  font-size: 0.9375rem;
  margin: 0;
  color: #64748b;
}

.filter-badge {
  display: inline-block;
  margin-left: 0.5rem;
  padding: 0.25rem 0.75rem;
  background: #e0e7ff;
  color: #6366f1;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 600;
}
</style>
