<template>
  <div class="skeleton-container">
    <div v-if="type === 'card'" class="skeleton-cards-grid">
      <div v-for="i in count" :key="i" class="skeleton-card">
        <div class="skeleton-image"></div>
        <div class="skeleton-content">
          <div class="skeleton-line skeleton-title"></div>
          <div class="skeleton-line skeleton-text-short"></div>
          <div class="skeleton-button"></div>
        </div>
      </div>
    </div>
    <div v-else-if="type === 'list'" class="skeleton-authors-grid">
      <div v-for="i in count" :key="i" class="skeleton-author-card">
        <div class="skeleton-avatar"></div>
        <div class="skeleton-author-content">
          <div class="skeleton-line skeleton-author-name"></div>
          <div class="skeleton-line skeleton-author-bio"></div>
          <div class="skeleton-button"></div>
        </div>
      </div>
    </div>
    <div v-else-if="type === 'table'" class="skeleton-table">
      <div v-for="i in count" :key="i" class="skeleton-table-row">
        <div class="skeleton-line"></div>
        <div class="skeleton-line"></div>
        <div class="skeleton-line"></div>
      </div>
    </div>
    <div v-else class="skeleton-default">
      <div class="skeleton-line"></div>
      <div class="skeleton-line"></div>
      <div class="skeleton-line skeleton-line-short"></div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  type: {
    type: String,
    default: 'default',
    validator: (value) => ['card', 'list', 'table', 'default'].includes(value)
  },
  count: {
    type: Number,
    default: 3
  }
})
</script>

<style scoped>
.skeleton-container {
  width: 100%;
}

.skeleton-cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 1.25rem;
  max-width: 1100px;
  margin: 0 auto;
  justify-items: center;
}

@media (min-width: 480px) {
  .skeleton-cards-grid {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 1.5rem;
  }
}

@media (min-width: 640px) {
  .skeleton-cards-grid {
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  }
}

@media (min-width: 768px) {
  .skeleton-cards-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 2rem;
  }
}

.skeleton-card {
  background: transparent;
  width: 100%;
  max-width: 200px;
  text-align: center;
}

.skeleton-image {
  width: 100%;
  aspect-ratio: 2 / 3;
  margin-bottom: 0.75rem;
  background: linear-gradient(90deg, #f5f3f0 25%, #e5e3e0 50%, #f5f3f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s ease-in-out infinite;
  border-radius: 0.25rem;
}

.skeleton-content {
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.skeleton-button {
  width: 80%;
  height: 2rem;
  background: linear-gradient(90deg, #f5f3f0 25%, #e5e3e0 50%, #f5f3f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s ease-in-out infinite;
  border-radius: 0.25rem;
  margin-top: 0.5rem;
}

.skeleton-line {
  height: 1rem;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  border-radius: 0.5rem;
  margin-bottom: 0.75rem;
  animation: loading 1.5s ease-in-out infinite;
}

.skeleton-title {
  height: 0.875rem;
  width: 90%;
  margin-bottom: 0.375rem;
}

.skeleton-text {
  width: 100%;
}

.skeleton-text-short {
  width: 70%;
  height: 0.75rem;
  margin-bottom: 0.625rem;
}

.skeleton-authors-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1.25rem;
  max-width: 1100px;
  margin: 0 auto;
  justify-items: center;
}

@media (min-width: 480px) {
  .skeleton-authors-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 1.5rem;
  }
}

@media (min-width: 640px) {
  .skeleton-authors-grid {
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  }
}

@media (min-width: 768px) {
  .skeleton-authors-grid {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 2rem;
  }
}

.skeleton-author-card {
  background: #ffffff;
  border-radius: 0.5rem;
  padding: 1.25rem;
  width: 100%;
  max-width: 240px;
  text-align: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.skeleton-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  margin: 0 auto 1rem;
  background: linear-gradient(90deg, #f5f3f0 25%, #e5e3e0 50%, #f5f3f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s ease-in-out infinite;
  flex-shrink: 0;
}

.skeleton-author-content {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.skeleton-author-name {
  height: 0.875rem;
  width: 70%;
  margin-bottom: 0.5rem;
}

.skeleton-author-bio {
  height: 0.75rem;
  width: 90%;
  margin-bottom: 1rem;
}

.skeleton-line-short {
  width: 60%;
}

.skeleton-table {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.skeleton-table-row {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1rem;
  padding: 1rem;
  background: white;
  border-radius: 0.5rem;
}

.skeleton-default {
  padding: 1rem;
}

@keyframes loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>

