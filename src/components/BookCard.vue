<template>
  <div class="book-card">
    <div class="book-card-image-wrapper">
      <div class="book-card-image">
        <img
          v-if="book.coverUrl"
          :src="book.coverUrl"
          :alt="book.title"
          loading="lazy"
          decoding="async"
          @load="onImageLoad"
          @error="onImageError"
        />
        <div v-else class="book-placeholder">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
            <path d="M1 2.828c.885-.37 2.154-.769 3.388-.893 1.33-.134 2.458.063 3.112.752v9.746c-.935-.53-2.12-.603-3.213-.493-1.18.12-2.37.461-3.287.811V2.828zm7.5-.141c.654-.689 1.782-.886 3.112-.752 1.234.124 2.503.523 3.388.893v9.923c-.918-.35-2.107-.692-3.287-.81-1.094-.111-2.278-.039-3.213.492V2.687zM8 1.783C7.015.936 5.587.81 4.287.94c-1.514.153-3.042.672-3.994 1.105A.5.5 0 0 0 0 2.5v11a.5.5 0 0 0 .707.455c.882-.4 2.303-.881 3.68-1.02 1.409-.142 2.59.087 3.223.87a.5.5 0 0 0 .78 0c.633-.783 1.814-1.012 3.222-.87 1.378.139 2.8.62 3.681 1.02A.5.5 0 0 0 16 13.5v-11a.5.5 0 0 0-.293-.455c-.952-.433-2.48-.952-3.994-1.105C10.413.81 8.985.936 8 1.783z"/>
          </svg>
        </div>
        <div class="book-card-overlay">
          <ViewDetailsButton :to="`/books/${book.id}`" />
        </div>
      </div>
    </div>
    <div class="book-card-info">
      <h5 class="book-title">{{ book.title }}</h5>
      <p v-if="authorName" class="book-author">{{ authorName }}</p>
      <p v-else class="book-year">{{ book.year }}</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthorsStore } from '../stores/authors'
import ViewDetailsButton from './ViewDetailsButton.vue'

const props = defineProps({
  book: {
    type: Object,
    required: true
  }
})

const authorsStore = useAuthorsStore()

const authorName = computed(() => {
  if (!authorsStore.authors || authorsStore.authors.length === 0) {
    return null
  }
  const author = authorsStore.authors.find(a => a.id === props.book.authorId)
  return author ? author.name : null
})

const onImageLoad = (event) => {
  event.target.style.opacity = '1'
  event.target.classList.add('loaded')
}

const onImageError = (event) => {
  event.target.style.display = 'none'
  const placeholder = event.target.nextElementSibling
  if (placeholder && placeholder.classList.contains('book-placeholder')) {
    placeholder.style.display = 'flex'
  }
}
</script>

<style scoped>
.book-card {
  background: transparent;
  transition: transform 0.2s ease, opacity 0.2s ease;
  text-align: center;
  width: 100%;
  max-width: 220px;
  margin: 0 auto;
  position: relative;
  will-change: transform;
  backface-visibility: hidden;
  transform: translateZ(0);
}

.book-card:hover {
  transform: translateY(-6px) translateZ(0);
}

.book-card-image-wrapper {
  position: relative;
  margin-bottom: 1rem;
}

.book-card-image {
  width: 100%;
  aspect-ratio: 2 / 3;
  overflow: hidden;
  background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
  border-radius: 0.75rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  position: relative;
  transition: box-shadow 0.2s ease, transform 0.2s ease;
  will-change: transform, box-shadow;
}

.book-card:hover .book-card-image {
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  transform: scale(1.02);
}

.book-card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.3s ease, opacity 0.3s ease;
  will-change: transform;
  image-rendering: -webkit-optimize-contrast;
  opacity: 1;
}

.book-card-image img.loaded {
  opacity: 1;
}

.book-card:hover .book-card-image img {
  transform: scale(1.08);
}

.book-card-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(180deg, transparent 0%, rgba(15, 23, 42, 0.75) 100%);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: 1rem;
  opacity: 0;
  transition: opacity 0.2s ease;
  border-radius: 0.75rem;
  pointer-events: none;
}

.book-card:hover .book-card-overlay {
  opacity: 1;
  pointer-events: auto;
}

.book-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #94a3b8;
  background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
  position: absolute;
  top: 0;
  left: 0;
}

.book-card-info {
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.book-title {
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 0.5rem 0;
  line-height: 1.4;
  text-align: center;
  min-height: 2.8em;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: color 0.2s ease;
}

.book-card:hover .book-title {
  color: #6366f1;
}

.book-author,
.book-year {
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  color: #64748b;
  margin: 0;
  line-height: 1.5;
  font-weight: 500;
}

@media (max-width: 640px) {
  .book-card {
    max-width: 100%;
  }
  
  .book-card-image {
    border-radius: 0.5rem;
  }
  
  .book-title {
    font-size: 0.9375rem;
  }
}

/* Performance optimizations */
@media (prefers-reduced-motion: reduce) {
  .book-card,
  .book-card-image,
  .book-card-image img,
  .book-card-overlay,
  .book-title {
    transition: none;
  }
}
</style>
