<template>
  <div>
    <section class="hero">
      <div class="container text-center">
        <h1 class="display-4 fw-bold mb-4">Discover Your Next Great Read</h1>
        <p class="lead mb-4">
          Explore our curated collection of books and meet the talented authors behind them. 
          Your literary journey starts here.
        </p>
        <div class="d-flex gap-3 justify-content-center flex-wrap">
          <router-link to="/books" class="btn btn-primary btn-lg">
            Browse Books
          </router-link>
          <router-link to="/authors" class="btn btn-outline-light btn-lg">
            Meet Authors
          </router-link>
        </div>
      </div>
    </section>

    <div class="container">
      <section class="features-section mb-5">
        <div class="section-header">
          <h2>Why Choose Us</h2>
          <p class="section-subtitle">Everything you need for your reading journey</p>
        </div>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">📖</div>
            <h4>Extensive Collection</h4>
            <p class="text-muted">
              Browse through thousands of books across various genres and categories
            </p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">✍️</div>
            <h4>Meet Authors</h4>
            <p class="text-muted">
              Discover the stories and backgrounds of your favorite authors
            </p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🔍</div>
            <h4>Easy Search</h4>
            <p class="text-muted">
              Find exactly what you're looking for with our powerful search tools
            </p>
          </div>
        </div>
      </section>

      <section class="bestsellers-section mb-5" v-if="recentBooks.length > 0">
        <div class="section-header">
          <h2>Best Sellers</h2>
          <p class="section-subtitle">Most popular titles this month</p>
        </div>
        <div class="books-grid">
          <div
            v-for="(book, index) in recentBooks"
            :key="book.id"
            class="book-item"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <BookCard :book="book" />
          </div>
        </div>
        <div class="text-center mt-5">
          <router-link to="/books" class="btn btn-primary">
            View All Books
          </router-link>
        </div>
      </section>

      <section class="cta-section text-center mb-5">
        <div class="section-header">
          <h2>Ready to Explore?</h2>
          <p class="lead mb-5">
            Start your reading adventure today or learn more about our platform.
          </p>
        </div>
        <div class="cta-buttons">
          <router-link to="/about" class="btn btn-outline-primary btn-lg">
            Learn More
          </router-link>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useBooksStore } from '../stores/books'
import BookCard from '../components/BookCard.vue'

const booksStore = useBooksStore()
const recentBooks = ref([])

onMounted(async () => {
  await booksStore.fetchList()
  recentBooks.value = booksStore.books.slice(0, 4)
})
</script>

<style scoped>
.hero {
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  color: #ffffff;
  padding: clamp(4rem, 10vw, 8rem) 0;
  margin-bottom: 4rem;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
}

.hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
  pointer-events: none;
}

.hero .container {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

@media (min-width: 640px) {
  .hero .container {
    padding: 0 1.5rem;
  }
}

@media (min-width: 1024px) {
  .hero .container {
    padding: 0 2rem;
  }
}

.hero h1 {
  color: #ffffff;
  margin-bottom: 1.5rem;
  text-shadow: 0 2px 20px rgba(0, 0, 0, 0.2);
}

.hero .lead {
  color: rgba(255, 255, 255, 0.95);
  margin-bottom: 2rem;
  font-size: clamp(1.125rem, 2.5vw, 1.375rem);
}

.section-header {
  text-align: center;
  margin-bottom: 3rem;
}

.section-header h2 {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 0.75rem;
  position: relative;
  display: inline-block;
  padding-bottom: 1rem;
}

.section-header h2::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 4px;
  background: linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%);
  border-radius: 2px;
}

.section-subtitle {
  font-size: 1.125rem;
  color: #64748b;
  margin: 0;
}

.features-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  max-width: 1100px;
  margin: 0 auto;
}

@media (min-width: 768px) {
  .features-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 2.5rem;
  }
}

.feature-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  padding: 2.5rem 2rem;
  text-align: center;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  border-color: #c7d2fe;
}

.feature-icon {
  font-size: 3.5rem;
  margin-bottom: 1.5rem;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1));
  transition: transform 0.3s;
}

.feature-card:hover .feature-icon {
  transform: scale(1.15) rotate(5deg);
}

.feature-card h4 {
  font-size: 1.25rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 1rem;
}

.feature-card p {
  color: #64748b;
  line-height: 1.7;
  margin: 0;
}

.books-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 0;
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

.cta-buttons {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 1rem;
}

section {
  margin-bottom: 4rem;
}

section:last-child {
  margin-bottom: 2rem;
}

@media (max-width: 640px) {
  .hero {
    padding: 3rem 0;
  }
  
  .features-grid {
    gap: 1.5rem;
  }
  
  .feature-card {
    padding: 2rem 1.5rem;
  }
  
  .books-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
  
  .cta-buttons {
    flex-direction: column;
    align-items: stretch;
  }
  
  .cta-buttons .btn {
    width: 100%;
  }
}
</style>
