<template>
  <div class="author-card">
    <div class="author-avatar-wrapper">
      <div class="author-avatar">
        <img
          v-if="author.avatarUrl"
          :src="author.avatarUrl"
          :alt="author.name"
          loading="lazy"
          @load="onImageLoad"
          @error="onImageError"
        />
        <div v-else class="avatar-placeholder">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 16 16">
            <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4zm-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10z"/>
          </svg>
        </div>
      </div>
      <div class="author-badge">✍️</div>
    </div>
    <div class="author-info">
      <h5 class="author-name">{{ author.name }}</h5>
      <p v-if="author.bio" class="author-bio">
        {{ truncate(author.bio, 100) }}
      </p>
    </div>
    <div class="author-card-action">
      <ViewDetailsButton :to="`/authors/${author.id}`" text="View Profile" />
    </div>
  </div>
</template>

<script setup>
import ViewDetailsButton from './ViewDetailsButton.vue'

defineProps({
  author: {
    type: Object,
    required: true
  }
})

const truncate = (text, length) => {
  if (!text) return ''
  return text.length > length ? text.substring(0, length) + '...' : text
}

const onImageLoad = (event) => {
  event.target.style.opacity = '1'
  event.target.classList.add('loaded')
}

const onImageError = (event) => {
  event.target.style.display = 'none'
  const placeholder = event.target.nextElementSibling
  if (placeholder && placeholder.classList.contains('avatar-placeholder')) {
    placeholder.style.display = 'flex'
  }
}
</script>

<style scoped>
.author-card {
  background: #ffffff;
  border-radius: 1rem;
  padding: 2rem 1.5rem;
  text-align: center;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 280px;
  margin: 0 auto;
  position: relative;
  overflow: hidden;
}

.author-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%);
  opacity: 0;
  transition: opacity 0.3s;
}

.author-card:hover {
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  transform: translateY(-6px);
  border-color: #c7d2fe;
}

.author-card:hover::before {
  opacity: 1;
}

.author-avatar-wrapper {
  position: relative;
  margin-bottom: 1.5rem;
}

.author-avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  margin: 0 auto;
  overflow: hidden;
  background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
  flex-shrink: 0;
  border: 4px solid #e2e8f0;
  transition: all 0.3s;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  position: relative;
}

.author-card:hover .author-avatar {
  border-color: #6366f1;
  transform: scale(1.1);
  box-shadow: 0 10px 15px -3px rgba(99, 102, 241, 0.3), 0 4px 6px -2px rgba(99, 102, 241, 0.2);
}

.author-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s, opacity 0.3s;
  opacity: 1;
  display: block;
}

.author-avatar img.loaded {
  opacity: 1;
}

.author-card:hover .author-avatar img {
  transform: scale(1.1);
}

.author-badge {
  position: absolute;
  bottom: -5px;
  right: 10px;
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  border: 3px solid #ffffff;
  transform: scale(0);
  transition: transform 0.3s;
}

.author-card:hover .author-badge {
  transform: scale(1) rotate(15deg);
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

.author-info {
  flex: 1;
  margin-bottom: 1.5rem;
  width: 100%;
  min-height: 80px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}

.author-name {
  font-family: 'Inter', sans-serif;
  font-size: 1.125rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 0.75rem 0;
  line-height: 1.3;
  transition: color 0.2s;
}

.author-card:hover .author-name {
  color: #6366f1;
}

.author-bio {
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  color: #64748b;
  line-height: 1.6;
  margin: 0;
  min-height: 4em;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.author-card-action {
  margin-top: auto;
  width: 100%;
  display: flex;
  justify-content: center;
}

@media (max-width: 640px) {
  .author-card {
    max-width: 100%;
    padding: 1.5rem 1.25rem;
  }
  
  .author-avatar {
    width: 80px;
    height: 80px;
  }
  
  .author-name {
    font-size: 1rem;
  }
}
</style>
