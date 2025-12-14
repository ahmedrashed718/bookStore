import { ref } from 'vue'

const toasts = ref([])
let toastIdCounter = 0

export const useToast = () => {
  const showToast = (message, type = 'info', duration = 3000) => {
    const id = ++toastIdCounter
    const toast = {
      id,
      message,
      type,
      duration
    }

    toasts.value.push(toast)

    setTimeout(() => {
      removeToast(id)
    }, duration)

    return id
  }

  const removeToast = (id) => {
    const index = toasts.value.findIndex(t => t.id === id)
    if (index !== -1) {
      toasts.value.splice(index, 1)
    }
  }

  const success = (message) => showToast(message, 'success')
  const error = (message) => showToast(message, 'danger')
  const info = (message) => showToast(message, 'info')
  const warning = (message) => showToast(message, 'warning')

  return {
    toasts,
    showToast,
    removeToast,
    success,
    error,
    info,
    warning
  }
}

