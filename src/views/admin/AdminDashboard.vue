<template>
  <div class="admin-dashboard">
    <div class="dashboard-header">
      <div class="header-content">
        <h1 class="dashboard-title">Admin Dashboard</h1>
        <p class="dashboard-subtitle">Manage your books and authors collection</p>
      </div>
    </div>

    <div class="stats-section">
      <div class="stats-grid">
        <div class="stat-card stat-card-books">
          <div class="stat-icon">
            <i class="fas fa-book"></i>
          </div>
          <div class="stat-content">
            <h5 class="stat-label">Total Books</h5>
            <h2 class="stat-value">{{ booksCount }}</h2>
            <router-link to="/admin/books" class="stat-link">
              View All Books <i class="fas fa-arrow-right"></i>
            </router-link>
          </div>
        </div>
        <div class="stat-card stat-card-authors">
          <div class="stat-icon">
            <i class="fas fa-user-pen"></i>
          </div>
          <div class="stat-content">
            <h5 class="stat-label">Total Authors</h5>
            <h2 class="stat-value">{{ authorsCount }}</h2>
            <router-link to="/admin/authors" class="stat-link">
              View All Authors <i class="fas fa-arrow-right"></i>
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <div class="actions-section">
      <h2 class="section-title">Quick Actions</h2>
      <div class="actions-grid">
        <router-link to="/admin/books/new" class="action-card action-card-primary">
          <div class="action-icon">
            <i class="fas fa-plus-circle"></i>
          </div>
          <h3 class="action-title">Add New Book</h3>
          <p class="action-description">Create a new book entry in your collection</p>
        </router-link>
        <router-link to="/admin/authors/new" class="action-card action-card-success">
          <div class="action-icon">
            <i class="fas fa-user-plus"></i>
          </div>
          <h3 class="action-title">Add New Author</h3>
          <p class="action-description">Add a new author to your database</p>
        </router-link>
        <router-link to="/admin/books" class="action-card action-card-info">
          <div class="action-icon">
            <i class="fas fa-book-open"></i>
          </div>
          <h3 class="action-title">Manage Books</h3>
          <p class="action-description">View, edit, or delete books</p>
        </router-link>
        <router-link to="/admin/authors" class="action-card action-card-warning">
          <div class="action-icon">
            <i class="fas fa-users"></i>
          </div>
          <h3 class="action-title">Manage Authors</h3>
          <p class="action-description">View, edit, or delete authors</p>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useBooksStore } from '../../stores/books'
import { useAuthorsStore } from '../../stores/authors'

const booksStore = useBooksStore()
const authorsStore = useAuthorsStore()

const booksCount = computed(() => booksStore.books.length)
const authorsCount = computed(() => authorsStore.authors.length)

onMounted(async () => {
  await Promise.all([
    booksStore.fetchList(),
    authorsStore.fetchList()
  ])
})
</script>

<style scoped>
.admin-dashboard {
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.dashboard-header {
  margin-bottom: 3rem;
  text-align: center;
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.header-content {
  flex: 1;
  text-align: center;
}

.dashboard-title {
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 0.75rem;
  letter-spacing: -0.02em;
}

.dashboard-subtitle {
  font-size: 1.125rem;
  color: #64748b;
  margin: 0;
}

.stats-section {
  margin-bottom: 4rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  max-width: 1000px;
  margin: 0 auto;
}

@media (min-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.stat-card {
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  color: #ffffff;
  border-radius: 1.5rem;
  padding: 2.5rem;
  box-shadow: 0 10px 25px rgba(99, 102, 241, 0.3);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.stat-card::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
  transition: transform 0.5s;
}

.stat-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(99, 102, 241, 0.4);
}

.stat-card:hover::before {
  transform: rotate(45deg);
}

.stat-card-authors {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  box-shadow: 0 10px 25px rgba(16, 185, 129, 0.3);
}

.stat-card-authors:hover {
  box-shadow: 0 20px 40px rgba(16, 185, 129, 0.4);
}

.stat-icon {
  font-size: 4rem;
  line-height: 1;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
  flex-shrink: 0;
}

.stat-icon i {
  display: block;
}

.stat-content {
  flex: 1;
  position: relative;
  z-index: 1;
}

.stat-label {
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 0.75rem;
  opacity: 0.9;
}

.stat-value {
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 800;
  margin: 0.5rem 0 1rem 0;
  line-height: 1;
}

.stat-link {
  color: #ffffff;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9375rem;
  transition: all 0.2s;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.stat-link:hover {
  transform: translateX(4px);
  opacity: 0.9;
}

.stat-link i {
  font-size: 0.875rem;
}

.actions-section {
  margin-bottom: 2rem;
}

.section-title {
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 2rem;
  text-align: center;
}

.actions-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 640px) {
  .actions-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .actions-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.action-card {
  background: #ffffff;
  border: 2px solid #e2e8f0;
  border-radius: 1rem;
  padding: 2rem;
  text-decoration: none;
  color: inherit;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.action-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%);
  transform: scaleX(0);
  transition: transform 0.3s;
}

.action-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  border-color: #c7d2fe;
}

.action-card:hover::before {
  transform: scaleX(1);
}

.action-card-primary:hover {
  border-color: #6366f1;
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.05) 0%, rgba(139, 92, 246, 0.05) 100%);
}

.action-card-primary::before {
  background: linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%);
}

.action-card-success:hover {
  border-color: #10b981;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, rgba(5, 150, 105, 0.05) 100%);
}

.action-card-success::before {
  background: linear-gradient(90deg, #10b981 0%, #059669 100%);
}

.action-card-info:hover {
  border-color: #3b82f6;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(37, 99, 235, 0.05) 100%);
}

.action-card-info::before {
  background: linear-gradient(90deg, #3b82f6 0%, #2563eb 100%);
}

.action-card-warning:hover {
  border-color: #f59e0b;
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.05) 0%, rgba(217, 119, 6, 0.05) 100%);
}

.action-card-warning::before {
  background: linear-gradient(90deg, #f59e0b 0%, #d97706 100%);
}

.action-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  transition: transform 0.3s;
  color: #6366f1;
}

.action-card-primary .action-icon {
  color: #6366f1;
}

.action-card-success .action-icon {
  color: #10b981;
}

.action-card-info .action-icon {
  color: #3b82f6;
}

.action-card-warning .action-icon {
  color: #f59e0b;
}

.action-card:hover .action-icon {
  transform: scale(1.15) rotate(5deg);
}

.action-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 0.75rem;
}

.action-description {
  font-size: 0.875rem;
  color: #64748b;
  margin: 0;
  line-height: 1.6;
}

@media (max-width: 640px) {
  .admin-dashboard {
    padding: 1.5rem 1rem;
  }
  
  .dashboard-header {
    flex-direction: column;
    align-items: stretch;
  }
  
  .stat-card {
    flex-direction: column;
    text-align: center;
    padding: 2rem 1.5rem;
  }
  
  .stat-icon {
    font-size: 3rem;
  }
  
  .action-card {
    padding: 1.5rem;
  }
}
</style>
