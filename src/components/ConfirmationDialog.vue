<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="isOpen" class="confirmation-overlay" @click.self="handleCancel">
        <div class="confirmation-dialog">
          <div class="dialog-header">
            <div class="dialog-icon">
              <i class="fas fa-exclamation-triangle"></i>
            </div>
            <h3 class="dialog-title">{{ title }}</h3>
          </div>
          <div class="dialog-body">
            <p class="dialog-message">{{ message }}</p>
          </div>
          <div class="dialog-actions">
            <button
              type="button"
              class="btn btn-cancel"
              @click="handleCancel"
            >
              <i class="fas fa-times"></i>
              Cancel
            </button>
            <button
              type="button"
              class="btn btn-confirm"
              :class="confirmButtonClass"
              @click="handleConfirm"
              :disabled="loading"
            >
              <span v-if="loading" class="spinner-small"></span>
              <i v-else :class="confirmIcon"></i>
              {{ loading ? 'Deleting...' : confirmText }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { watch } from 'vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    default: 'Confirm Action'
  },
  message: {
    type: String,
    required: true
  },
  confirmText: {
    type: String,
    default: 'Confirm'
  },
  confirmIcon: {
    type: String,
    default: 'fas fa-check'
  },
  confirmButtonClass: {
    type: String,
    default: 'btn-danger'
  },
  loading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['confirm', 'cancel', 'update:isOpen'])

const handleConfirm = () => {
  emit('confirm')
}

const handleCancel = () => {
  emit('cancel')
  emit('update:isOpen', false)
}

watch(() => props.isOpen, (newVal) => {
  if (newVal) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
})
</script>

<style scoped>
.confirmation-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 1rem;
  animation: fadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.confirmation-dialog {
  background: #ffffff;
  border-radius: 1.5rem;
  box-shadow: 
    0 25px 50px -12px rgba(0, 0, 0, 0.25),
    0 0 0 1px rgba(0, 0, 0, 0.05);
  max-width: 440px;
  width: 100%;
  overflow: hidden;
  animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  transform-origin: center;
  position: relative;
}

.confirmation-dialog::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #ef4444 0%, #dc2626 50%, #b91c1c 100%);
  opacity: 0.8;
}

.dialog-header {
  padding: 2.5rem 2rem 1.5rem;
  text-align: center;
  position: relative;
}

.dialog-icon {
  width: 72px;
  height: 72px;
  margin: 0 auto 1.25rem;
  background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ef4444;
  font-size: 2.25rem;
  box-shadow: 
    0 10px 25px -5px rgba(239, 68, 68, 0.2),
    0 0 0 4px rgba(239, 68, 68, 0.05);
  animation: iconPulse 2s ease-in-out infinite;
  position: relative;
}

.dialog-icon::after {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 2px solid rgba(239, 68, 68, 0.1);
  animation: iconRipple 2s ease-in-out infinite;
}

@keyframes iconPulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

@keyframes iconRipple {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  100% {
    transform: scale(1.3);
    opacity: 0;
  }
}

.dialog-title {
  font-size: 1.625rem;
  font-weight: 800;
  color: #0f172a;
  margin: 0;
  letter-spacing: -0.02em;
}

.dialog-body {
  padding: 0 2rem 2rem;
}

.dialog-message {
  font-size: 1.0625rem;
  color: #64748b;
  line-height: 1.7;
  margin: 0;
  text-align: center;
  font-weight: 500;
}

.dialog-actions {
  padding: 0 2rem 2rem;
  display: flex;
  gap: 0.875rem;
  justify-content: center;
}

.btn {
  padding: 0.875rem 1.75rem;
  border-radius: 0.75rem;
  font-weight: 600;
  font-size: 0.9375rem;
  border: none;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  min-width: 110px;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.btn::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  transform: translate(-50%, -50%);
  transition: width 0.6s, height 0.6s;
}

.btn:hover::before {
  width: 300px;
  height: 300px;
}

.btn-cancel {
  background: #f8fafc;
  color: #475569;
  border: 2px solid #e2e8f0;
}

.btn-cancel:hover {
  background: #f1f5f9;
  border-color: #cbd5e1;
  color: #334155;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.btn-cancel:active {
  transform: translateY(0);
}

.btn-confirm {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(239, 68, 68, 0.25);
}

.btn-confirm:hover:not(:disabled) {
  background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(239, 68, 68, 0.35);
}

.btn-confirm:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: 0 4px 14px rgba(239, 68, 68, 0.25);
}

.btn-confirm:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.btn-confirm.btn-success {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  box-shadow: 0 4px 14px rgba(16, 185, 129, 0.25);
}

.btn-confirm.btn-success:hover:not(:disabled) {
  background: linear-gradient(135deg, #059669 0%, #047857 100%);
  box-shadow: 0 8px 20px rgba(16, 185, 129, 0.35);
}

.btn i {
  font-size: 1rem;
  position: relative;
  z-index: 1;
}

.btn span {
  position: relative;
  z-index: 1;
}

.spinner-small {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .confirmation-dialog,
.modal-leave-active .confirmation-dialog {
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s;
}

.modal-enter-from .confirmation-dialog,
.modal-leave-to .confirmation-dialog {
  opacity: 0;
  transform: translateY(30px) scale(0.96);
}

@media (max-width: 640px) {
  .confirmation-overlay {
    padding: 0.75rem;
  }
  
  .confirmation-dialog {
    border-radius: 1.25rem;
  }
  
  .dialog-header {
    padding: 2rem 1.5rem 1.25rem;
  }
  
  .dialog-icon {
    width: 64px;
    height: 64px;
    font-size: 2rem;
  }
  
  .dialog-title {
    font-size: 1.5rem;
  }
  
  .dialog-body {
    padding: 0 1.5rem 1.75rem;
  }
  
  .dialog-message {
    font-size: 1rem;
  }
  
  .dialog-actions {
    padding: 0 1.5rem 1.75rem;
    flex-direction: column-reverse;
    gap: 0.75rem;
  }
  
  .btn {
    width: 100%;
    padding: 1rem 1.75rem;
  }
  
  .btn-confirm {
    order: -1;
  }
}
</style>


