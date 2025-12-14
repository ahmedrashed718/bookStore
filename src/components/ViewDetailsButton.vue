<template>
  <router-link :to="to" class="view-details-btn">
    <span>{{ text }}</span>
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
      <path fill-rule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"/>
    </svg>
  </router-link>
</template>

<script setup>
defineProps({
  to: {
    type: String,
    required: true
  },
  text: {
    type: String,
    default: 'View Details'
  }
})
</script>

<style scoped>
.view-details-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.5rem 1rem;
  background: #ffd700;
  color: #000;
  text-decoration: none;
  font-weight: 500;
  font-size: 0.8125rem;
  border-radius: 0.25rem;
  transition: all 0.2s;
  font-family: 'Inter', sans-serif;
}

.view-details-btn svg {
  width: 14px;
  height: 14px;
}

.view-details-btn:hover {
  background: #e6c200;
  color: #000;
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.view-details-btn svg {
  transition: transform 0.2s;
}

.view-details-btn:hover svg {
  transform: translateX(2px);
}
</style>

