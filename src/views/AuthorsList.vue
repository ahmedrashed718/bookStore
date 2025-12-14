<template>
  <div class="container">
    <div class="page-header">
      <h1>Authors</h1>
    </div>

    <div class="filters-section">
      <div class="filter-item">
        <SearchInput
          v-model="searchTerm"
          placeholder="Search by name..."
          @update:modelValue="handleSearch"
        />
      </div>
    </div>

    <div class="content-section">
      <SkeletonLoader v-if="authorsStore.loading" type="list" :count="6" />

      <div v-else-if="authorsStore.error" class="alert alert-danger">
        <strong>Error:</strong> {{ authorsStore.error }}
      </div>

      <EmptyState
        v-else-if="authorsStore.authors.length === 0"
        title="No authors found"
        description="Try adjusting your search criteria."
      >
        <template #icon>
          <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" fill="currentColor" viewBox="0 0 16 16">
            <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4zm-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10z"/>
          </svg>
        </template>
      </EmptyState>

      <div v-else class="authors-grid">
        <div
          v-for="author in authorsStore.authors"
          :key="author.id"
          class="author-item"
        >
          <AuthorCard :author="author" />
        </div>
      </div>
    </div>

    <div v-if="authorsStore.authors.length > 0 && !authorsStore.loading" class="results-info">
      <p class="text-muted">
        Showing {{ authorsStore.authors.length }} author{{ authorsStore.authors.length !== 1 ? 's' : '' }}
        <span v-if="searchTerm">
          (filtered)
        </span>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthorsStore } from '../stores/authors'
import AuthorCard from '../components/AuthorCard.vue'
import SearchInput from '../components/SearchInput.vue'
import SkeletonLoader from '../components/SkeletonLoader.vue'
import EmptyState from '../components/EmptyState.vue'

const authorsStore = useAuthorsStore()
const searchTerm = ref('')
let searchTimeout = null

const handleSearch = () => {
  if (searchTimeout) {
    clearTimeout(searchTimeout)
  }
  searchTimeout = setTimeout(() => {
    authorsStore.fetchList(searchTerm.value)
  }, 300)
}

onMounted(async () => {
  await authorsStore.fetchList()
})
</script>

<style scoped>
.page-header {
  text-align: center;
  margin-bottom: 1.5rem;
}

.page-header h1 {
  font-size: clamp(1.5rem, 4vw, 2rem);
  margin: 0;
  font-weight: 600;
}

.filters-section {
  display: flex;
  justify-content: center;
  margin-bottom: 2rem;
}

.filter-item {
  width: 100%;
  max-width: 400px;
}

.content-section {
  min-height: 300px;
}

.authors-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1.25rem;
  max-width: 1100px;
  margin: 0 auto;
  justify-items: center;
  align-items: start;
}

@media (min-width: 480px) {
  .authors-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 1.5rem;
  }
}

@media (min-width: 640px) {
  .authors-grid {
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  }
}

@media (min-width: 768px) {
  .authors-grid {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 2rem;
  }
}

@media (min-width: 1024px) {
  .authors-grid {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  }
}

.author-item {
  width: 100%;
  max-width: 240px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
}

@media (max-width: 479px) {
  .authors-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
  
  .author-item {
    max-width: none;
  }
}

.results-info {
  text-align: center;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #e5e7eb;
}

.results-info p {
  font-size: 0.875rem;
  margin: 0;
}
</style>
