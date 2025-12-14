<template>
  <div class="search-input-wrapper">
    <div class="search-input-icon">
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
        <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
      </svg>
    </div>
    <input
      :value="modelValue"
      :type="type"
      :placeholder="placeholder"
      class="search-input"
      :class="{ 'search-input-focused': isFocused }"
      @input="$emit('update:modelValue', $event.target.value)"
      @focus="isFocused = true"
      @blur="isFocused = false"
    />
    <button
      v-if="modelValue && clearable"
      type="button"
      class="search-input-clear"
      @click="$emit('update:modelValue', '')"
      aria-label="Clear search"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
        <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293 5.354 4.646z"/>
      </svg>
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: 'Search...'
  },
  type: {
    type: String,
    default: 'text'
  },
  clearable: {
    type: Boolean,
    default: true
  }
})

defineEmits(['update:modelValue'])

const isFocused = ref(false)
</script>

<style scoped>
.search-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
}

.search-input-icon {
  position: absolute;
  left: 1rem;
  color: #94a3b8;
  pointer-events: none;
  z-index: 1;
  transition: color 0.2s;
}

.search-input {
  width: 100%;
  padding: 0.875rem 1rem 0.875rem 3rem;
  border: 2px solid #e2e8f0;
  border-radius: 0.75rem;
  font-size: 1rem;
  transition: all 0.2s;
  background: #ffffff;
  outline: none;
  color: #0f172a;
  font-weight: 500;
}

.search-input::placeholder {
  color: #94a3b8;
}

.search-input:focus,
.search-input-focused {
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.search-input:focus + .search-input-icon,
.search-input-focused ~ .search-input-icon {
  color: #6366f1;
}

.search-input-clear {
  position: absolute;
  right: 0.75rem;
  background: none;
  border: none;
  color: #94a3b8;
  cursor: pointer;
  padding: 0.375rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s;
  z-index: 1;
  width: 28px;
  height: 28px;
}

.search-input-clear:hover {
  color: #6366f1;
  background: rgba(99, 102, 241, 0.1);
}

.search-input-clear:active {
  transform: scale(0.95);
}
</style>
